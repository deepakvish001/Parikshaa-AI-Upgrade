#include <stdio.h>

static long long p[100000];
static int starts[100000];

/* Fewest readers needed if nobody may read more than x pages: give each reader chapters
   in order while they fit. x >= max(p), so every chapter fits on its own.
   Sums reach 10^14, so long long; stop as soon as more than k readers are needed. */
static int blocks_at(int n, long long x, int k) {
    int blocks = 1;
    long long cur = 0;
    for (int i = 0; i < n; i++) {
        if (cur + p[i] > x) {
            blocks++;
            if (blocks > k) return blocks;
            cur = p[i];
        } else {
            cur += p[i];
        }
    }
    return blocks;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    long long longest = 0, total = 0;
    for (int i = 0; i < n; i++) {
        scanf("%lld", &p[i]);
        if (p[i] > longest) longest = p[i];
        total += p[i];
    }
    /* Decision: at most k blocks of at most x pages? If x works, x + 1 works.
       lo = max(p): the longest chapter must fit. hi = sum(p): 1 block holds everything. */
    long long lo = longest, hi = total, ans = total;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        if (blocks_at(n, mid, k) <= k) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    /* The split: each reader takes as many chapters as fit in ans pages,
       but leaves at least 1 chapter for every reader still to come. */
    int pos = 0;
    for (int j = 0; j < k; j++) {
        int start = pos;
        long long cur = 0;
        while (pos < n && cur + p[pos] <= ans && n - (pos + 1) >= k - 1 - j) {
            cur += p[pos];
            pos++;
        }
        starts[j] = start + 1;
    }
    printf("%lld\n", ans);
    for (int j = 0; j < k; j++) printf(j ? " %d" : "%d", starts[j]);
    printf("\n");
    return 0;
}
