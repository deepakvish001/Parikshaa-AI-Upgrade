#include <stdio.h>

int main(void) {
    long long d, s;
    if (scanf("%lld %lld", &d, &s) != 2) return 0;
    long long mins = (d * 60 * 2 + s) / (2 * s);    /* add half of s before the cut, so the cut rounds */
    printf("%lld\n", mins);
    return 0;
}
