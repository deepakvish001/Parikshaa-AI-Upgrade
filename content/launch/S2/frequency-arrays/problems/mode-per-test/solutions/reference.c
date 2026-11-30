#include <stdio.h>

#define MAXV 100000

static int a[100000];
static int cnt[MAXV + 1]; /* a global: made once, starts full of zeros */

int mode_of(const int *a, int n) {
    for (int i = 0; i < n; i++) cnt[a[i]]++;
    /* Walk this day's codes, not all 100001 boxes. Strict > keeps the smaller code on a tie. */
    int best = a[0];
    int best_count = cnt[a[0]];
    for (int i = 0; i < n; i++) {
        int x = a[i];
        if (cnt[x] > best_count || (cnt[x] == best_count && x < best)) {
            best = x;
            best_count = cnt[x];
        }
    }
    /* Clear only the boxes this day used, so the next day starts from zeros. */
    for (int i = 0; i < n; i++) cnt[a[i]] = 0;
    return best;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        for (int i = 0; i < n; i++) scanf("%d", &a[i]);
        printf("%d\n", mode_of(a, n));
    }
    return 0;
}
