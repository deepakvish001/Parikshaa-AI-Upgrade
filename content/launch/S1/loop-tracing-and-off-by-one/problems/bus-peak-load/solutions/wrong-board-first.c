#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long onBoard = 0;
    long long best = 0;
    for (int i = 1; i <= n; i++) {
        long long a, b;
        if (scanf("%lld %lld", &a, &b) != 2) return 0;
        /* the new people get on before the others get off: for a moment both groups
           are counted, so the bus looks fuller than it ever is */
        onBoard = onBoard + b;
        if (onBoard > best) {
            best = onBoard;
        }
        onBoard = onBoard - a;
    }
    printf("%lld\n", best);
    return 0;
}
