#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;   /* the number of stops is already read */

    for (int i = 1; i <= n; i++) {
        long long a, b;
        if (scanf("%lld %lld", &a, &b) != 2) return 0;   /* off and on at stop i (already read) */
        /* yahan likho: update the number on board in the right order and keep the largest */
    }

    /* yahan likho: print the largest number of people on the bus at any moment */

    return 0;
}
