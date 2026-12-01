#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int p, q = 0;
    for (p = 2; p <= n / 2; p++) {
        q = n - p;
        int pPrime = 1;
        for (int d = 2; d * d <= p; d++) {
            if (p % d == 0) {
                pPrime = 0;
                break;
            }
        }
        if (!pPrime) {
            continue;
        }
        int qPrime = 1;
        for (int d = 2; d * d <= q; d++) {
            if (q % d == 0) {
                qPrime = 0;
                break;
            }
        }
        if (qPrime) {
            break;
        }
    }
    printf("%d %d\n", p, q);
    return 0;
}
