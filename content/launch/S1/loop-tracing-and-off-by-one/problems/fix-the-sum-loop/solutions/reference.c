#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long total = 0;                     /* fixed: a 64-bit total */
    for (int i = 1; i <= n; i++) {           /* fixed: <= so that n itself is added */
        total += i;
    }
    printf("%lld\n", total);
    return 0;
}
