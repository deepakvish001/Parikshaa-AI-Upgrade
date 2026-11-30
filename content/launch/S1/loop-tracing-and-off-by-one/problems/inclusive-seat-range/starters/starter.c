#include <stdio.h>

int main(void) {
    int f, l;
    if (scanf("%d %d", &f, &l) != 2) return 0;   /* the first and the last seat number are already read */

    /* yahan likho: a for loop over the seats f to l (both included); print the count and the sum */
    /* (the sum can pass 2147483647: keep it in a long long and print it with %lld) */

    return 0;
}
