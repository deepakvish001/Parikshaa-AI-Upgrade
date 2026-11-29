#include <stdio.h>

int main(void) {
    long long p, q, d;
    if (scanf("%lld %lld %lld", &p, &q, &d) != 3) return 0;
    long long bill = p * q;
    long long discount = bill * d / 100;
    long long pay = bill - discount;
    printf("%lld\n", pay);
    return 0;
}
