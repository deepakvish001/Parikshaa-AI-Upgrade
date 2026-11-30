#include <stdio.h>

int main(void) {
    long long g, b;
    if (scanf("%lld %lld", &g, &b) != 2) return 0;
    long long bags = g / b;      /* whole-number division: the full bags */
    long long loose = g % b;     /* the remainder: the grams that did not fill a bag */
    printf("%lld %lld\n", bags, loose);
    return 0;
}
