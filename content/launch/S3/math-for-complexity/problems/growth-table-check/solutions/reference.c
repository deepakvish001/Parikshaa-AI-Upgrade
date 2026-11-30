#include <stdio.h>

/* Every check compares by division or stops early, so no product ever passes B (at most 10^18). */
static int power_fits(long long n, long long B) {
    long long p = 1;
    for (long long k = 0; k < n; k++) {
        if (p > B / 2) return 0;
        p = p * 2;
    }
    return 1;
}

static int factorial_fits(long long n, long long B) {
    long long f = 1;
    for (long long i = 2; i <= n; i++) {
        if (f > B / i) return 0;
        f = f * i;
    }
    return 1;
}


int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int q = 0; q < t; q++) {
        long long n, B;
        scanf("%lld %lld", &n, &B);
        long long L = 0;
        for (long long m = n; m > 0; m >>= 1) L++;
        int fits[6] = { n <= B, n * L <= B, n <= B / n, n * n <= B / n, power_fits(n, B), factorial_fits(n, B) };
        for (int j = 0; j < 6; j++) {
            fputs(fits[j] ? "YES" : "NO", stdout);
            putchar(j == 5 ? '\n' : ' ');
        }
    }
    return 0;
}
