#include <stdio.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;   /* the number on the board is already read */

    /* yahan likho: try d = 2, 3, 4, ... while d * d <= n; at the first d that divides n, keep it and break; if no d divides n, the answer is n itself; print the answer */

    return 0;
}
