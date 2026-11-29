#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 1; i <= n; i++) {
        long long rowSum = 0;
        for (int j = 1; j <= n; j++) {
            rowSum += i * j;
        }
        printf("%lld\n", rowSum);
    }
    return 0;
}
