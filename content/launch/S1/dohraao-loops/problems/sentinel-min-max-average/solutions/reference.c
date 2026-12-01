#include <stdio.h>

int main(void) {
    long long x;
    long long total = 0;
    long long count = 0;
    if (scanf("%lld", &x) != 1) return 0;
    long long lo = x, hi = x;
    while (x != 1000001) {
        total += x;
        count++;
        if (x < lo) lo = x;
        if (x > hi) hi = x;
        if (scanf("%lld", &x) != 1) break;
    }
    printf("%lld %lld %.2f\n", lo, hi, (double) total / count);
    return 0;
}
