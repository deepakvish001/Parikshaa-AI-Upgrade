#include <stdio.h>

int main(void) {
    long long b, w;
    if (scanf("%lld %lld", &b, &w) != 2) return 0;
    if (b <= w) {                    /* the 2 sides are swapped: this asks "is the balance at most the amount?" */
        printf("%lld\n", b - w);
    } else {
        printf("INSUFFICIENT\n");
    }
    return 0;
}
