#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;   /* the last number on the board, n, is already read */

    /* yahan likho: for each i from 1 to n, take a copy of i and add up its binary digits with % 2 and / 2; print the total number of 1s */

    return 0;
}
