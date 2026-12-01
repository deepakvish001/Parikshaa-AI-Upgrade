#include <stdio.h>

int main(void) {
    int n;
    long long L, R;
    if (scanf("%d %lld %lld", &n, &L, &R) != 3) return 0;
    /* run_r: run of prices <= R ending here; run_l: run of prices < L ending here.
       The stretches ending here with peak in [L, R] number run_r - run_l. */
    long long run_r = 0, run_l = 0, count = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        scanf("%lld", &x);
        run_r = (x <= R) ? run_r + 1 : 0;
        run_l = (x < L) ? run_l + 1 : 0;
        count += run_r - run_l;
    }
    printf("%lld\n", count);
    return 0;
}
