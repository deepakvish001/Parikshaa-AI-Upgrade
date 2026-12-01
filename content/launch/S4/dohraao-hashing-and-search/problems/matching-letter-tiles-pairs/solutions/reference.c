#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* No hash map in C: keep the 26 tile counts of every B child, sort them, and binary search the need of each A child. */
static char buf[100005];

static int cmp26(const void *x, const void *y) {
    return memcmp(x, y, 26 * sizeof(int));
}

static void count_tiles(const char *w, int *cnt) {
    memset(cnt, 0, 26 * sizeof(int));
    for (; *w; w++) cnt[*w - 'a']++;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int tcount[26];
    scanf("%100004s", buf);
    count_tiles(buf, tcount);
    int (*acnt)[26] = malloc(sizeof(int[26]) * (size_t)n);
    int (*bcnt)[26] = malloc(sizeof(int[26]) * (size_t)m);
    for (int i = 0; i < n; i++) {
        scanf("%100004s", buf);
        count_tiles(buf, acnt[i]);
    }
    for (int j = 0; j < m; j++) {
        scanf("%100004s", buf);
        count_tiles(buf, bcnt[j]);
    }
    qsort(bcnt, (size_t)m, sizeof(int[26]), cmp26);
    long long ans = 0;
    int need[26];
    for (int i = 0; i < n; i++) {
        int ok = 1;
        for (int ch = 0; ch < 26; ch++) {
            need[ch] = tcount[ch] - acnt[i][ch];
            if (need[ch] < 0) ok = 0;
        }
        if (!ok) continue;
        /* first B count array >= need, and first one > need */
        int lo = 0, hi = m - 1, first = m;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (cmp26(bcnt[mid], need) >= 0) { first = mid; hi = mid - 1; } else lo = mid + 1;
        }
        lo = 0; hi = m - 1;
        int after = m;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (cmp26(bcnt[mid], need) > 0) { after = mid; hi = mid - 1; } else lo = mid + 1;
        }
        ans += after - first;
    }
    printf("%lld\n", ans);
    free(acnt);
    free(bcnt);
    return 0;
}
