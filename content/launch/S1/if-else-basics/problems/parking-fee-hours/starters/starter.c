#include <stdio.h>

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;   /* the minutes the scooter was parked are already read */

    /* yahan likho: if m <= 60 the fee is 20, else 20 + (started extra hours) * 10; print the fee */

    return 0;
}
