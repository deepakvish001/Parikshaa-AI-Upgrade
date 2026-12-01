#include <stdio.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int tc = 1; tc <= t; tc++) {
        long long n;
        scanf("%lld", &n);
        if (n % 2 == 0) {
            printf("EVEN\n");
        } else {
            printf("ODD\n");
        }
    }
    return 0;
}
