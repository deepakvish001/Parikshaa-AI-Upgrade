#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long total = 0;        /* up to 500000500000: needs 64 bits */
    int i = 1;
    while (i <= n) {
        total += i;
        i++;
    }
    printf("%lld\n", total);
    return 0;
}
