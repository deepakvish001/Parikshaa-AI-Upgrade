#include <stdio.h>

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int t = 0; t < q; t++) {
        unsigned int x;
        scanf("%u", &x);
        /* unsigned int is 32 bits here: >> fills with 0 and << drops what passes bit 31. */
        unsigned int y = ((x & 0xAAAAAAAAu) >> 1) | ((x & 0x55555555u) << 1);
        printf("%u\n", y);
    }
    return 0;
}
