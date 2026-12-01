#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long total = 0;
    int sign = 1;
    for (int i = 1; i <= n; i++) {
        total += sign * i;
        sign = -sign;
    }
    printf("%lld\n", total);
    return 0;
}
