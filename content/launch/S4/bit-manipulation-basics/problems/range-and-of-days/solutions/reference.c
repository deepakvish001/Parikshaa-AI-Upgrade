#include <stdio.h>

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long l, r;
        scanf("%lld %lld", &l, &r);
        /* clear the lowest set bit of r while r > l: what is left is the common prefix of l and r */
        while (r > l) r &= r - 1;
        printf("%lld\n", r);
    }
    return 0;
}
