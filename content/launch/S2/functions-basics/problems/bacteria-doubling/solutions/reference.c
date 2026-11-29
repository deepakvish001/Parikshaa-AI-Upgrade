#include <stdio.h>

/* Start from 1 and multiply by base exactly exp times.
   For exp = 0 the loop never runs, so power(b, 0) = 1. */
long long power(long long base, int exp) {
    long long result = 1;
    for (int i = 0; i < exp; i++) {
        result *= base;
    }
    return result;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long s;
        int h;
        scanf("%lld %d", &s, &h);
        printf("%lld\n", s * power(2, h));
    }
    return 0;
}
