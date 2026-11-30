#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;   /* the first token of the day is already read */

    /* yahan likho: try m = n, n + 1, n + 2, ...; for each m add its digits (use a copy of m); break at the first m whose digit sum is a multiple of 10; print m */

    return 0;
}
