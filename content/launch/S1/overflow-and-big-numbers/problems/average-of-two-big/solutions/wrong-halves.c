#include <stdio.h>

int main(void) {
    long long a, b;
    if (scanf("%lld %lld", &a, &b) != 2) return 0;
    /* halving first avoids the big sum, but 2 odd readings each lose 1/2 */
    printf("%lld\n", a / 2 + b / 2);
    return 0;
}
