#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int count = 0;
    for (int x = 2; x <= n; x++) {
        int isPrime = 1;
        for (int d = 2; d * d <= x; d++) {
            if (x % d == 0) {
                isPrime = 0;
                break;
            }
        }
        if (isPrime) {
            count++;
        }
    }
    printf("%d\n", count);
    return 0;
}
