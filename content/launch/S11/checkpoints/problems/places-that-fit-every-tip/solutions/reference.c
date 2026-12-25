#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Lane j joins a[j] and b[j]; tip i says crossing v[i] is d[i] minutes away. Writes the count and the smallest. */
void fitting_places(int n, int k, const int* a, const int* b, const int* v, const int* d, int* total, int* first) {
    int m = n + 1;
    int* mem = (int*)malloc((size_t)m * 12 * sizeof(int));
    int *head = mem, *next = mem + m, *to = mem + 3 * m, *top = mem + 5 * m, *second = mem + 6 * m;
    int *low = mem + 7 * m, *parent = mem + 8 * m, *order = mem + 9 * m, *down = mem + 10 * m, *best = mem + 11 * m;
    const int far = 1000000000;
    int edges = 0;
    for (int x = 0; x <= n; x++) {
        head[x] = -1;
        top[x] = second[x] = -far;
        low[x] = far;
        parent[x] = 0;
    }
    for (int j = 0; j < n - 1; j++) {
        to[edges] = b[j];
        next[edges] = head[a[j]];
        head[a[j]] = edges++;
        to[edges] = a[j];
        next[edges] = head[b[j]];
        head[b[j]] = edges++;
    }
    for (int i = 0; i < k; i++) {
        if (-d[i] > top[v[i]]) top[v[i]] = -d[i];
        if (-d[i] < low[v[i]]) low[v[i]] = -d[i];
    }
    order[0] = 1;
    int size = 1;
    for (int h = 0; h < size; h++) {
        int x = order[h];
        for (int e = head[x]; e >= 0; e = next[e])
            if (to[e] != parent[x]) {
                parent[to[e]] = x;
                order[size++] = to[e];
            }
    }
    for (int x = 0; x <= n; x++) down[x] = top[x];
    for (int h = n - 1; h > 0; h--) {
        int x = order[h], p = parent[x], value = down[x] + 1;
        if (value > down[p]) {
            second[p] = down[p];
            down[p] = value;
        } else if (value > second[p]) second[p] = value;
        if (low[x] + 1 < low[p]) low[p] = low[x] + 1;
    }
    for (int x = 0; x <= n; x++) best[x] = down[x];
    for (int h = 1; h < n; h++) {
        int x = order[h], p = parent[x];
        int other = (down[p] == down[x] + 1 ? second[p] : down[p]) + 1;
        if (other > best[x]) {
            second[x] = best[x];
            best[x] = other;
        } else if (other > second[x]) second[x] = other;
        down[x] = best[x];
        if (low[p] + 1 < low[x]) low[x] = low[p] + 1;
    }
    *total = 0;
    *first = 0;
    for (int x = 1; x <= n; x++)
        if (best[x] == 0 && low[x] == 0) {
            (*total)++;
            if (*first == 0) *first = x;
        }
    free(mem);
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* mem = (int*)malloc((size_t)(2 * n + 2 * k) * sizeof(int));
    int *a = mem, *b = mem + n, *v = mem + 2 * n, *d = mem + 2 * n + k;
    for (int j = 0; j < n - 1; j++) scanf("%d %d", &a[j], &b[j]);
    for (int i = 0; i < k; i++) scanf("%d %d", &v[i], &d[i]);
    int total, first;
    fitting_places(n, k, a, b, v, d, &total, &first);
    printf("%d %d\n", total, first);
    free(mem);
    return 0;
}
