#include <stdio.h>

/* Total = n(n+1)(n+2) / 6, dividing one factor by 3 and one by 2 before multiplying. */
int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;
    long long f[3] = {n, n + 1, n + 2};
    for (int j = 0; j < 3; j++) {
        if (f[j] % 3 == 0) { f[j] /= 3; break; }
    }
    for (int j = 0; j < 3; j++) {
        if (f[j] % 2 == 0) { f[j] /= 2; break; }
    }
    printf("%lld\n", f[0] * f[1] * f[2]);
    return 0;
}
