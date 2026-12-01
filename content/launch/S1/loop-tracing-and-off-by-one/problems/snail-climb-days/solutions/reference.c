#include <stdio.h>

int main(void) {
    long long h, u, d;
    if (scanf("%lld %lld %lld", &h, &u, &d) != 3) return 0;
    long long days;
    if (u >= h) {
        days = 1;                                   /* out on day 1, before any night */
    } else {
        long long rest = h - u;                     /* what is left for the last day's climb */
        long long step = u - d;                     /* the gain of one full day and night */
        long long more = (rest + step - 1) / step;  /* ceil(rest / step) with whole numbers */
        days = 1 + more;
    }
    printf("%lld\n", days);
    return 0;
}
