#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int u, v, d; } Link;
static int by_length(const void* a, const void* b) {
    int x = ((const Link*)a)->d, y = ((const Link*)b)->d;
    return x < y ? -1 : x > y;
}
/* Link i is (u[i], v[i], d[i]), question i is (a[i], b[i], k[i]). Write each range to out. */
void smallest_range(int n, const int* radar, int m, const int* u, const int* v, const int* d, int q, const int* a, const int* b, const int* k, int* out) {
    int far = 2147483647;
    int* par = malloc((n + 1) * sizeof(int));
    int* when = malloc((n + 1) * sizeof(int));
    int* size = malloc((n + 1) * sizeof(int));
    int* len = malloc((n + 1) * sizeof(int));
    int* cap = malloc((n + 1) * sizeof(int));
    int** times = malloc((n + 1) * sizeof(int*));
    int** counts = malloc((n + 1) * sizeof(int*));
    for (int i = 1; i <= n; i++) {
        par[i] = i;
        when[i] = far;
        size[i] = len[i] = 1;
        cap[i] = 2;
        times[i] = calloc(2, sizeof(int));
        counts[i] = calloc(2, sizeof(int));
        counts[i][0] = radar[i - 1];
    }
    Link* links = malloc((m + 1) * sizeof(Link));
    for (int i = 0; i < m; i++) links[i] = (Link){u[i], v[i], d[i]};
    qsort(links, m, sizeof(Link), by_length);
    for (int i = 0; i < m; i++) {
        int x = links[i].u, y = links[i].v;
        while (par[x] != x) x = par[x];
        while (par[y] != y) y = par[y];
        if (x == y) continue;
        if (size[x] < size[y]) {
            int t = x;
            x = y;
            y = t;
        }
        par[y] = x;
        when[y] = links[i].d;
        size[x] += size[y];
        if (len[x] == cap[x]) {
            cap[x] *= 2;
            times[x] = realloc(times[x], cap[x] * sizeof(int));
            counts[x] = realloc(counts[x], cap[x] * sizeof(int));
        }
        times[x][len[x]] = links[i].d;
        counts[x][len[x]] = counts[x][len[x] - 1] + counts[y][len[y] - 1];
        len[x]++;
    }
    for (int i = 0; i < q; i++) {
        int x = a[i], y = b[i], low = 0;
        out[i] = -1;
        while (x != y) {
            if (when[x] > when[y]) {
                int t = x;
                x = y;
                y = t;
            }
            if (when[x] == far) {
                low = -1;
                break;
            }
            if (when[x] > low) low = when[x];
            x = par[x];
        }
        while (low >= 0) {
            if (counts[x][len[x] - 1] >= k[i]) {
                int lo = 0, hi = len[x] - 1;
                while (lo < hi) {
                    int mid = (lo + hi) / 2;
                    if (counts[x][mid] < k[i]) lo = mid + 1;
                    else hi = mid;
                }
                out[i] = times[x][lo] > low ? times[x][lo] : low;
                break;
            }
            if (when[x] == far) break;
            if (when[x] > low) low = when[x];
            x = par[x];
        }
    }
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int* radar = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &radar[i]);
    int* e[6];
    for (int j = 0; j < 6; j++) e[j] = malloc((j < 3 ? m + 1 : q) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d", &e[0][i], &e[1][i], &e[2][i]);
    for (int i = 0; i < q; i++) scanf("%d %d %d", &e[3][i], &e[4][i], &e[5][i]);
    int* out = malloc(q * sizeof(int));
    smallest_range(n, radar, m, e[0], e[1], e[2], q, e[3], e[4], e[5], out);
    for (int i = 0; i < q; i++) printf("%d\n", out[i]);
    return 0;
}
