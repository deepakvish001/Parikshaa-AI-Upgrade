#include <stdio.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;
    int best_d = 0, best_c = -1;
    for (int d = 0; d <= 9; d++) {
        long long m = n;
        int c = 0;
        do {
            if (m % 10 == d) c++;
            m /= 10;
        } while (m > 0);
        if (c > best_c) {
            best_d = d;
            best_c = c;
        }
    }
    printf("%d %d\n", best_d, best_c);
    return 0;
}
