#include <stdio.h>

/* C has no references, so the function takes the two addresses and writes through them with *. */
void swap_gullaks(long long *a, long long *b) {
    long long temp = *a;
    *a = *b;
    *b = temp;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long a, b;
        int m;
        scanf("%lld %lld %d", &a, &b, &m);
        for (int i = 0; i < m; i++) {
            char c;
            scanf(" %c", &c);
            if (c == 'S') {
                swap_gullaks(&a, &b);
            } else {
                long long x;
                scanf("%lld", &x);
                if (c == 'A') a += x;
                else b += x;
            }
        }
        printf("%lld %lld\n", a, b);
    }
    return 0;
}
