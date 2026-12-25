#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int next_free(int* nxt, int x) {
    while (nxt[x] != x) {
        nxt[x] = nxt[nxt[x]];
        x = nxt[x];
    }
    return x;
}

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

/* rows: start[u] .. start[u + 1] in to[], sorted */
static void make_rows(int n, int m, const int* from, const int* other, int* start, int* to) {
    for (int i = 0; i < m; i++) start[from[i]]++;
    for (int i = 1; i <= n + 1; i++) start[i] += start[i - 1];
    for (int i = 0; i < m; i++) to[--start[from[i]]] = other[i];
    for (int u = 1; u <= n; u++) qsort(to + start[u], start[u + 1] - start[u], sizeof(int), by_value);
}

static int search_all(int n, const int* start, const int* to, const int* roots, int nroots, int* order, int* sizes) {
    int* nxt = malloc((n + 2) * sizeof(int));
    int* ptr = malloc((n + 1) * sizeof(int));
    int* stack = malloc((n + 1) * sizeof(int));
    for (int i = 0; i < n + 2; i++) nxt[i] = i;
    for (int i = 0; i <= n; i++) ptr[i] = 1;
    int done = 0, count = 0;
    for (int r = 0; r < nroots; r++) {
        int s = roots[r];
        if (next_free(nxt, s) != s) continue;
        nxt[s] = s + 1;
        int top = 0, before = done;
        stack[top++] = s;
        while (top > 0) {
            int u = stack[top - 1];
            int v = next_free(nxt, ptr[u]);
            if (v > n) {
                order[done++] = u;
                top--;
                continue;
            }
            ptr[u] = v + 1;
            if (!bsearch(&v, to + start[u], start[u + 1] - start[u], sizeof(int), by_value)) {
                nxt[v] = v + 1;
                stack[top++] = v;
            }
        }
        sizes[count++] = done - before;
    }
    free(nxt);
    free(ptr);
    free(stack);
    return count;
}

/* village v[i] cannot hear u[i]. out = {parties, heralds, biggest}. */
void horn_groups(int n, int m, const int* u, const int* v, int* out) {
    int* start = calloc(n + 2, sizeof(int));
    int* back = calloc(n + 2, sizeof(int));
    int* to = malloc((m + 1) * sizeof(int));
    int* from = malloc((m + 1) * sizeof(int));
    int* roots = malloc(n * sizeof(int));
    int* order = malloc(n * sizeof(int));
    int* second = malloc(n * sizeof(int));
    int* sizes = malloc(n * sizeof(int));
    make_rows(n, m, u, v, start, to);
    make_rows(n, m, v, u, back, from);
    for (int i = 0; i < n; i++) roots[i] = i + 1;
    search_all(n, start, to, roots, n, order, sizes);
    for (int i = 0; i < n; i++) roots[i] = order[n - 1 - i];
    int parties = search_all(n, back, from, roots, n, second, sizes);
    int biggest = 0;
    for (int i = 0; i < parties; i++)
        if (sizes[i] > biggest) biggest = sizes[i];
    out[0] = parties;
    out[1] = sizes[0];
    out[2] = biggest;
    int* reached = malloc(n * sizeof(int));
    int* count = malloc(n * sizeof(int));
    search_all(n, start, to, roots, 1, reached, count);
    if (count[0] != n) out[1] = 0;
    free(reached);
    free(count);
    free(start);
    free(back);
    free(to);
    free(from);
    free(roots);
    free(order);
    free(second);
    free(sizes);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = malloc((m + 1) * sizeof(int));
    int* v = malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    int out[3];
    horn_groups(n, m, u, v, out);
    printf("%d %d %d\n", out[0], out[1], out[2]);
    free(u);
    free(v);
    return 0;
}
