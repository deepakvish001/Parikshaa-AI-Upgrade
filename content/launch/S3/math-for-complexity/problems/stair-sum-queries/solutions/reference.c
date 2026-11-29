#include <stdio.h>

/* n * (n + 1) reaches about 10^18 for n = 10^9, so every value is long long. */
long long stair_sum(long long n) {
    return n * (n + 1) / 2;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int i = 0; i < t; i++) {
        long long n;
        scanf("%lld", &n);
        printf("%lld\n", stair_sum(n));
    }
    return 0;
}
