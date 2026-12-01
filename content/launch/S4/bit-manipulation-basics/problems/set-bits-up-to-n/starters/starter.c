#include <stdio.h>

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long n;
        scanf("%lld", &n);
        long long total = 0;   /* TODO: the total number of 1 bits in the page numbers 1..n */
        printf("%lld\n", total);
    }
    return 0;
}
