#include <stdio.h>

int main(void) {
    long long b, w;
    if (scanf("%lld %lld", &b, &w) != 2) return 0;
    if (w <= b) {                    /* taking all of the balance is allowed */
        printf("%lld\n", b - w);
    } else {
        printf("INSUFFICIENT\n");
    }
    return 0;
}
