#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void counts_from(const int* head, const int* nxt, const int* to, int n, int start, int* rides) {
    int* order = malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) rides[i] = -1;
    rides[start] = 0;
    order[0] = start;
    int size = 1;
    for (int at = 0; at < size; at++) {
        int x = order[at];
        for (int k = head[x]; k >= 0; k = nxt[k])
            if (rides[to[k]] < 0) {
                rides[to[k]] = rides[x] + 1;
                order[size++] = to[k];
            }
    }
    free(order);
}

/* Writes the numbers of the ferries to paint into paint and returns how many. */
int ferries_to_paint(int n, int m, const int* u, const int* v, int a, int b, int* paint) {
    int* head = malloc((n + 1) * sizeof(int));
    int* nxt = malloc((2 * m + 1) * sizeof(int));
    int* to = malloc((2 * m + 1) * sizeof(int));
    int* from_a = malloc((n + 1) * sizeof(int));
    int* to_b = malloc((n + 1) * sizeof(int));
    int e = 0, found = 0;
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        to[e] = v[i]; nxt[e] = head[u[i]]; head[u[i]] = e++;
        to[e] = u[i]; nxt[e] = head[v[i]]; head[v[i]] = e++;
    }
    counts_from(head, nxt, to, n, a, from_a);
    counts_from(head, nxt, to, n, b, to_b);
    int total = from_a[b];
    for (int i = 0; i < m && total >= 0; i++) {
        int x = u[i], y = v[i];
        if (from_a[x] < 0) continue;
        if (from_a[x] + 1 + to_b[y] == total || from_a[y] + 1 + to_b[x] == total) paint[found++] = i + 1;
    }
    free(head); free(nxt); free(to); free(from_a); free(to_b);
    return found;
}

int main(void) {
    int n, m, a, b;
    if (scanf("%d %d %d %d", &n, &m, &a, &b) != 4) return 0;
    int* u = malloc((m + 1) * sizeof(int));
    int* v = malloc((m + 1) * sizeof(int));
    int* paint = malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    int found = ferries_to_paint(n, m, u, v, a, b, paint);
    printf("%d\n", found);
    for (int i = 0; i < found; i++) printf("%d%c", paint[i], i + 1 < found ? ' ' : '\n');
    free(u); free(v); free(paint);
    return 0;
}
