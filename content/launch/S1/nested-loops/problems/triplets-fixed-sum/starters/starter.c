#include <stdio.h>

int main(void) {
    int n, s;
    if (scanf("%d %d", &n, &s) != 2) return 0;   /* the heaviest crate and the wanted total are already read */

    /* yahan likho: for a = 1..n and, inside, b = a + 1..n, work out c = s - a - b; count the pair when b < c and c <= n; print the count */

    return 0;
}
