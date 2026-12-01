#include <stdio.h>
#include <stdlib.h>

/* Backtracking in increasing order, so the ways come out in dictionary order. A branch is kept
   only if it can still be finished: r numbers taken from v, v + 1, ..., n can make exactly every
   total between the r smallest (v + ... + v + r - 1) and the r largest (n - r + 1 + ... + n).
   Each way found is printed at once. */
static int N, M, K, found, depth;
static int path[64];

static void pick(int start, int r, long long rem) {
    if (r == 0) {
        for (int i = 0; i < K; i++) printf(i ? " %d" : "%d", path[i]);
        printf("\n");
        found++;
        return;
    }
    for (int v = start; v <= N - r + 1; v++) {
        long long low = (long long)r * v + (long long)r * (r - 1) / 2;
        if (low > rem) break;
        long long high = v + (long long)(r - 1) * N - (long long)(r - 1) * (r - 2) / 2;
        if (high < rem) continue;
        path[depth++] = v;
        pick(v + 1, r - 1, rem - v);
        depth--;
        if (found == M) return;
    }
}

/* Counts the ways first (with the same search), so the count line can be printed before them. */
static int count_ways(int start, int r, long long rem, int limit) {
    if (r == 0) return 1;
    int c = 0;
    for (int v = start; v <= N - r + 1 && c < limit; v++) {
        long long low = (long long)r * v + (long long)r * (r - 1) / 2;
        if (low > rem) break;
        long long high = v + (long long)(r - 1) * N - (long long)(r - 1) * (r - 2) / 2;
        if (high < rem) continue;
        c += count_ways(v + 1, r - 1, rem - v, limit - c);
    }
    return c;
}

void first_ways(int n, int k, long long s, int m) {
    N = n;
    K = k;
    M = m;
    found = 0;
    depth = 0;
    printf("%d\n", count_ways(1, k, s, m));
    pick(1, k, s);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, k, m;
        long long s;
        scanf("%d %d %lld %d", &n, &k, &s, &m);
        first_ways(n, k, s, m);
    }
    return 0;
}
