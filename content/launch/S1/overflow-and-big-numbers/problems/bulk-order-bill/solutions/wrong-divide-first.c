#include <stdio.h>

int main(void) {
    long long p, q, d;
    if (scanf("%lld %lld %lld", &p, &q, &d) != 3) return 0;
    long long bill = p * q;
    /* divides by 100 before multiplying by d: the part of bill below 100 is lost */
    long long discount = bill / 100 * d;
    printf("%lld\n", bill - discount);
    return 0;
}
