#include <stdio.h>

int main(void) {
    long long a, t;
    int f;
    if (scanf("%lld %lld %d", &a, &t, &f) != 3) return 0;
    /* compare a / t with 75 / 100 by multiplying both sides by 100 * t: no division, no rounding */
    if (a * 100 >= 75 * t || (f == 1 && a * 100 >= 60 * t)) {
        printf("ALLOWED\n");
    } else {
        printf("DETAINED\n");
    }
    return 0;
}
