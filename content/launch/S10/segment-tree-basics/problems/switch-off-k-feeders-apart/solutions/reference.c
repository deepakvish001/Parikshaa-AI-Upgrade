#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define LOW (-1000000000000000000LL)
/* tree[node][firstOff * 8 + lastOff * 4 + count] */
static long long tree[1 << 17][16];

static long long bigger(long long a, long long b) {
    return a > b ? a : b;
}

static void leaf(int node, long long x) {
    for (int s = 0; s < 16; s++) tree[node][s] = LOW;
    tree[node][0] = 0;
    tree[node][13] = x;
}

static void pull(int node) {
    const long long *left = tree[2 * node], *right = tree[2 * node + 1];
    long long* res = tree[node];
    for (int s = 0; s < 16; s++) res[s] = LOW;
    for (int a = 0; a < 16; a += 8)
        for (int i = 0; i < 4; i++) {
            long long open = left[a + i], either = bigger(open, left[a + 4 + i]);
            for (int j = 0; i + j < 4; j++)
                for (int d = 0; d < 8; d += 4)
                    res[a + d + i + j] = bigger(res[a + d + i + j], bigger(either + right[d + j], open + right[8 + d + j]));
        }
}

/* events[j] = {1, i, x, 0} new load, {2, l, r, k} question. Writes the answers to out, returns how many. */
int best_relief(int n, const int* load, int q, int (*events)[4], long long* out) {
    int size = 1;
    while (size < n) size *= 2;
    for (int i = 0; i < size; i++) leaf(size + i, i < n ? load[i] : 0);
    for (int node = size - 1; node > 0; node--) pull(node);
    int m = 0, first[64], last[64];
    for (int s = 0; s < q; s++) {
        int a = events[s][1], b = events[s][2], k = events[s][3];
        if (events[s][0] == 1) {
            int node = size + a - 1;
            leaf(node, b);
            for (node /= 2; node > 0; node /= 2) pull(node);
            continue;
        }
        int f = 0, g = 0;
        for (int lo = a - 1 + size, hi = b + size; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) first[f++] = lo++;
            if (hi & 1) last[g++] = --hi;
        }
        while (g > 0) first[f++] = last[--g];
        long long open[4] = {0, LOW, LOW, LOW}, taken[4] = {LOW, LOW, LOW, LOW};
        for (int x = 0; x < f; x++) {
            const long long* block = tree[first[x]];
            long long next_open[4] = {LOW, LOW, LOW, LOW}, next_taken[4] = {LOW, LOW, LOW, LOW};
            for (int i = 0; i <= k; i++) {
                long long either = bigger(open[i], taken[i]);
                for (int j = 0; i + j <= k; j++) {
                    next_open[i + j] = bigger(next_open[i + j], bigger(either + block[j], open[i] + block[8 + j]));
                    next_taken[i + j] = bigger(next_taken[i + j], bigger(either + block[4 + j], open[i] + block[12 + j]));
                }
            }
            for (int c = 0; c < 4; c++) {
                open[c] = next_open[c];
                taken[c] = next_taken[c];
            }
        }
        long long best = bigger(open[k], taken[k]);
        out[m++] = best >= 0 ? best : -1;
    }
    return m;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* load = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &load[i]);
    int (*events)[4] = malloc(q * sizeof(*events));
    for (int i = 0; i < q; i++) scanf("%d %d %d %d", &events[i][0], &events[i][1], &events[i][2], &events[i][3]);
    long long* out = (long long*)malloc(q * sizeof(long long));
    int m = best_relief(n, load, q, events, out);
    for (int i = 0; i < m; i++) printf("%lld\n", out[i]);
    free(load);
    free(events);
    free(out);
    return 0;
}
