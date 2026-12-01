#include <stdio.h>

int main(void) {
    long long n;                        /* the swapped number can pass 2^31 - 1: use 64 bits */
    if (scanf("%lld", &n) != 1) return 0;
    int k = 0;
    long long t = n;
    while (t > 0) {
        k++;
        t = t / 10;
    }
    long long p = 1;
    for (int i = 1; i < k; i++) {
        p = p * 10;
    }
    long long ans;
    if (k == 1) {
        ans = n;
    } else {
        long long first = n / p;
        long long last = n % 10;
        long long middle = (n % p) / 10;
        ans = last * p + middle * 10 + first;
    }
    printf("%lld\n", ans);
    return 0;
}
