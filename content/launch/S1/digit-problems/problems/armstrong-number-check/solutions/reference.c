#include <stdio.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;
    /* pass 1: count the digits on a copy, because the loop destroys the number it works on */
    long long t = n;
    int k = 0;
    while (t > 0) {
        k++;
        t = t / 10;
    }
    /* pass 2: add each digit to the power k, again on a fresh copy */
    t = n;
    long long total = 0;            /* 9 nines give 9 * 9^9 = 3486784401: more than an int holds */
    while (t > 0) {
        long long d = t % 10;
        long long p = 1;
        for (int i = 0; i < k; i++) {
            p = p * d;              /* d to the power k by repeated multiplying, no pow() */
        }
        total = total + p;
        t = t / 10;
    }
    if (total == n) {
        printf("YES\n");
    } else {
        printf("NO\n");
    }
    return 0;
}
