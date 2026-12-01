#include <stdio.h>

int main(void) {
    int L, D;
    if (scanf("%d %d", &L, &D) != 2) return 0;   /* the water level and the danger mark are already read */

    /* yahan likho: if L is above D, print ALERT and then L - D; else print SAFE and then D - L (each on its own line) */

    return 0;
}
