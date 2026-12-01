#include <stdio.h>

static int cnt[100001];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    /* cnt[v] = innings with exactly v runs; every score above n goes to cnt[n]. */
    for (int i = 0; i < n; i++) {
        long long x;
        scanf("%lld", &x);
        cnt[x < n ? (int)x : n]++;
    }
    int atleast = 0, ans = 0;
    /* Walk h down from n. atleast = how many scores are >= h. */
    for (int h = n; h >= 1; h--) {
        atleast += cnt[h];
        if (atleast >= h) {
            ans = h;
            break;
        }
    }
    printf("%d\n", ans);
    return 0;
}
