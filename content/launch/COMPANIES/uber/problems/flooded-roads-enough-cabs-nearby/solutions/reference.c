#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int parent_[20005], sz_[20005], joined_[20005], len_[20005], cap_[20005];
static int *times_[20005], *sums_[20005];

static void add_entry(int x, int t, int s) {
    if (len_[x] == cap_[x]) {
        cap_[x] = cap_[x] ? 2 * cap_[x] : 2;
        times_[x] = (int*)realloc(times_[x], cap_[x] * sizeof(int));
        sums_[x] = (int*)realloc(sums_[x], cap_[x] * sizeof(int));
    }
    times_[x][len_[x]] = t;
    sums_[x][len_[x]++] = s;
}

static void join(int a, int b, int t) {
    while (parent_[a]) a = parent_[a];
    while (parent_[b]) b = parent_[b];
    if (a == b) return;
    if (sz_[a] < sz_[b]) { int x = a; a = b; b = x; }
    parent_[b] = a;
    sz_[a] += sz_[b];
    int total = sums_[a][len_[a] - 1] + sums_[b][len_[b] - 1];
    joined_[b] = len_[a];
    add_entry(a, t, total);
}

/* drivers[1..n]; road i is (from[i], to[i]); closed = road numbers (1-based) in flood order. Write q answers. */
void last_safe(int n, const int* drivers, int m, const int* from, const int* to, int d, const int* closed,
               int q, const int* u, const int* k, int* answers) {
    for (int i = 1; i <= n; i++) {
        sz_[i] = 1;
        add_entry(i, d, drivers[i]);
    }
    char* flooded = (char*)calloc(m + 1, 1);
    for (int i = 0; i < d; i++) flooded[closed[i] - 1] = 1;
    for (int i = 0; i < m; i++)
        if (!flooded[i]) join(from[i], to[i], d);
    for (int t = d - 1; t >= 0; t--) join(from[closed[t] - 1], to[closed[t] - 1], t);
    for (int i = 0; i < q; i++) {
        int x = u[i], start = 0, result = -1;
        while (x) {
            int lo = start, hi = len_[x];
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (sums_[x][mid] >= k[i]) hi = mid;
                else lo = mid + 1;
            }
            if (lo < len_[x]) {
                result = times_[x][lo];
                break;
            }
            start = joined_[x];
            x = parent_[x];
        }
        answers[i] = result;
    }
    free(flooded);
}

int main(void) {
    int n, m, d, q;
    if (scanf("%d %d %d %d", &n, &m, &d, &q) != 4) return 0;
    int* drivers = (int*)calloc(n + 1, sizeof(int));
    int* from = (int*)calloc(m + 1, sizeof(int));
    int* to = (int*)calloc(m + 1, sizeof(int));
    int* closed = (int*)calloc(d + 1, sizeof(int));
    int* u = (int*)calloc(q, sizeof(int));
    int* k = (int*)calloc(q, sizeof(int));
    int* answers = (int*)calloc(q, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &drivers[i]);
    for (int i = 0; i < m; i++) scanf("%d %d", &from[i], &to[i]);
    for (int i = 0; i < d; i++) scanf("%d", &closed[i]);
    for (int i = 0; i < q; i++) scanf("%d %d", &u[i], &k[i]);
    last_safe(n, drivers, m, from, to, d, closed, q, u, k, answers);
    for (int i = 0; i < q; i++) printf("%d\n", answers[i]);
    return 0;
}
