#include <stdio.h>

int main(void) {
    long long x;
    long long total = 0;
    long long count = 0;
    if (scanf("%lld", &x) != 1) return 0;
    /* the 0 stops the loop before it is added or counted */
    while (x != 0) {
        total += x;
        count++;
        if (scanf("%lld", &x) != 1) break;
    }
    printf("%lld %lld\n", total, count);
    return 0;
}
