#include <stdio.h>

int main(void) {
    int l, w, h;
    if (scanf("%d %d %d", &l, &w, &h) != 3) return 0;   /* the 3 sides are already read (each fits in int, the volume does not) */

    /* yahan likho: make the FIRST multiply 64-bit (1LL * l * w * h) and print the volume with %lld */

    return 0;
}
