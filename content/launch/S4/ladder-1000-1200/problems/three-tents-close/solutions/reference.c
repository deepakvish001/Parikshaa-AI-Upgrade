#include <stdio.h>

static long long x[200000];

int main(void) {
    int n;
    long long d;
    if (scanf("%d %lld", &n, &d) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &x[i]);
    int l = 0;
    long long ans = 0;
    for (int r = 0; r < n; r++) {
        while (x[r] - x[l] > d) l++;
        long long m = r - l; /* 64-bit before the multiplication */
        ans += m * (m - 1) / 2;
    }
    printf("%lld\n", ans);
    return 0;
}
