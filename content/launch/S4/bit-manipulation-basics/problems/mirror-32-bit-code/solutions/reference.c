#include <stdio.h>

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int t = 0; t < q; t++) {
        unsigned int x;
        scanf("%u", &x);
        /* Bit i goes to bit 31 - i: take the bits of x from bit 0 up, and push each one
           into y from the right, exactly 32 times, so the leading zeros count too. */
        unsigned int y = 0;
        for (int i = 0; i < 32; i++) {
            y = (y << 1) | ((x >> i) & 1u);
        }
        printf("%u\n", y);
    }
    return 0;
}
