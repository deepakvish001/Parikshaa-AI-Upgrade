#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long* best;
static long long* lazy;
static int size;

static void add_from(int t, int c) {
    int node = size + t - 1;
    best[node] += c;
    lazy[node] += c;
    while (node > 1) {
        if (!(node & 1)) {
            best[node + 1] += c;
            lazy[node + 1] += c;
        }
        node >>= 1;
        long long l = best[2 * node], r = best[2 * node + 1];
        best[node] = (l > r ? l : r) + lazy[node];
    }
}

static int larger_first(const void* x, const void* y) {
    return *(const int*)y - *(const int*)x;
}

/* changes holds t, k, c three at a time. a and b may be changed. */
void empty_seats(int n, int m, int q, int* a, int* b, const int* changes, long long* answers) {
    int* at_least = calloc(n + 2, sizeof(int));
    int* members = calloc(m + 2, sizeof(int));
    for (int j = 0; j < m; j++) at_least[b[j]]++;
    for (int v = n; v >= 0; v--) at_least[v] += at_least[v + 1];
    for (int i = 0; i < n; i++) members[a[i]]++;
    for (int v = m; v >= 0; v--) members[v] += members[v + 1];
    size = 1;
    while (size < m) size *= 2;
    best = malloc(2 * size * sizeof(long long));
    lazy = calloc(2 * size, sizeof(long long));
    for (int i = 0; i < 2 * size; i++) best[i] = -1000000000000000000LL;
    int* order = malloc(m * sizeof(int));
    memcpy(order, b, m * sizeof(int));
    qsort(order, m, sizeof(int), larger_first);
    long long shortfall = 0;
    for (int t = 1; t <= m; t++) {
        shortfall += order[t - 1] - members[t];
        best[size + t - 1] = shortfall;
    }
    for (int node = size - 1; node > 0; node--) best[node] = best[2 * node] > best[2 * node + 1] ? best[2 * node] : best[2 * node + 1];
    for (int x = 0; x < q; x++) {
        int kind = changes[3 * x], k = changes[3 * x + 1] - 1, c = changes[3 * x + 2];
        if (kind == 1) {
            int old = a[k];
            a[k] = old + c;
            add_from(c > 0 ? old + 1 : old, -c);
        } else {
            int old = b[k], t;
            b[k] = old + c;
            if (c > 0) t = at_least[old + 1]++ + 1;
            else t = at_least[old]--;
            add_from(t, c);
        }
        answers[x] = best[1] > 0 ? best[1] : 0;
    }
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int* a = malloc(n * sizeof(int));
    int* b = malloc(m * sizeof(int));
    int* changes = malloc(3 * q * sizeof(int));
    long long* answers = calloc(q, sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int j = 0; j < m; j++) scanf("%d", &b[j]);
    for (int x = 0; x < 3 * q; x++) scanf("%d", &changes[x]);
    empty_seats(n, m, q, a, b, changes, answers);
    for (int x = 0; x < q; x++) printf("%lld\n", answers[x]);
    return 0;
}
