#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long total = 0;
    for (long long i = 1; i <= n; i++) {
        total += i * i;
    }
    printf("%lld\n", total);
    return 0;
}
