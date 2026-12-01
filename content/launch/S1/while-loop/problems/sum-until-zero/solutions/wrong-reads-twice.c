#include <stdio.h>

int main(void) {
    long long x;
    long long total = 0;
    long long count = 0;
    if (scanf("%lld", &x) != 1) return 0;
    /* reads again at the top of the loop: the first number is thrown away, and the 0 is counted */
    while (x != 0) {
        if (scanf("%lld", &x) != 1) break;
        total += x;
        count++;
    }
    printf("%lld %lld\n", total, count);
    return 0;
}
