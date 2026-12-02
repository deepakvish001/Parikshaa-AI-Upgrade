#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    long long mx = 0;
    for (int i = 0; i < n; i++) {
        scanf("%lld", &a[i]);
        if (a[i] > mx) mx = a[i];
    }
    long long total = (long long)n * (n + 1) / 2;
    long long ans = 0;
    /* bit b is lit in every stretch except those inside a run of boards without bit b */
    for (int b = 0; (mx >> b) > 0; b++) {
        long long zero = 0, run = 0;
        for (int i = 0; i < n; i++) {
            if ((a[i] >> b) & 1) {
                zero += run * (run + 1) / 2;
                run = 0;
            } else {
                run++;
            }
        }
        zero += run * (run + 1) / 2;
        ans += (total - zero) * (1LL << b);
    }
    printf("%lld\n", ans);
    free(a);
    return 0;
}
