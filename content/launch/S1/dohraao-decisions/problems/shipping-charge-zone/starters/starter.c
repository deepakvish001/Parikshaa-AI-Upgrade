#include <stdio.h>

int main(void) {
    char z;
    int g;
    if (scanf(" %c %d", &z, &g) != 2) return 0;   /* zone letter and parcel weight in grams are already read */

    /* yahan likho: pick the base charge with a switch on z, add 10 for every started 500 g above 500 g, or print INVALID */

    return 0;
}
