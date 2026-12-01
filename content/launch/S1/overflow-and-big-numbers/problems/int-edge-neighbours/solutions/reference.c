#include <stdio.h>

int main(void) {
    long long x;
    if (scanf("%lld", &x) != 1) return 0;
    long long left = x - 1;
    long long right = x + 1;
    printf("%lld %lld\n", left, right);
    return 0;
}
