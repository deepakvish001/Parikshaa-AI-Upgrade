#include <stdio.h>

/* 2^(k+1) - 1 built as (2^k - 1) + 2^k, so 2^63 is never formed. */
long long jar_total(int k) {
    long long top = 1LL << k;
    return (top - 1) + top;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int i = 0; i < t; i++) {
        int k;
        scanf("%d", &k);
        printf("%lld\n", jar_total(k));
    }
    return 0;
}
