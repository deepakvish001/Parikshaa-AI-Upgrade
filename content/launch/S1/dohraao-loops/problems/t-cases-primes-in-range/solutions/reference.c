#include <stdio.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int tc = 1; tc <= t; tc++) {
        int a, b;
        scanf("%d %d", &a, &b);
        int count = 0;
        for (int x = a; x <= b; x++) {
            if (x < 2) continue;
            int isPrime = 1;
            for (int d = 2; d * d <= x; d++) {
                if (x % d == 0) {
                    isPrime = 0;
                    break;
                }
            }
            if (isPrime) count++;
        }
        printf("%d\n", count);
    }
    return 0;
}
