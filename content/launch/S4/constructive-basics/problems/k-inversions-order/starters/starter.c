#include <stdio.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int c = 0; c < t; c++) {
        long long n, k;
        scanf("%lld %lld", &n, &k);
        /* TODO: build a line of 1..n with exactly k out-of-order pairs, or -1 */
        printf("\n");
    }
    return 0;
}
