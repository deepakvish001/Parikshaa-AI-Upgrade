#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;   /* the size of the chart is already read */

    /* yahan likho: for each row i = 1..n, set a long long row sum to 0, add i * j for j = 1..n, then print the row sum on its own line (print it with %lld) */

    return 0;
}
