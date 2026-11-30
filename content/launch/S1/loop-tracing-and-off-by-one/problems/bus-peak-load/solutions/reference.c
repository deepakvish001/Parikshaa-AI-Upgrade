#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long onBoard = 0;
    long long best = 0;                         /* the bus starts empty */
    for (int i = 1; i <= n; i++) {
        long long a, b;
        if (scanf("%lld %lld", &a, &b) != 2) return 0;
        onBoard = onBoard - a;                  /* people get off first */
        onBoard = onBoard + b;                  /* then people get on */
        if (onBoard > best) {                   /* check only after the boarding */
            best = onBoard;
        }
    }
    printf("%lld\n", best);
    return 0;
}
