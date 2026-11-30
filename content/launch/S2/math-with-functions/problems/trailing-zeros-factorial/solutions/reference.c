#include <stdio.h>

/* Count the 5s in n!: n / 5 + n / 25 + n / 125 + ... */
long long trailing_zeros(long long n) {
    long long count = 0;
    long long m = n;
    while (m >= 5) {
        m /= 5;
        count += m;
    }
    return count;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        scanf("%lld", &n);
        printf("%lld\n", trailing_zeros(n));
    }
    return 0;
}
