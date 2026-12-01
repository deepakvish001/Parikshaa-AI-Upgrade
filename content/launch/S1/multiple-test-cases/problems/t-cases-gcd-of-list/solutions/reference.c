#include <stdio.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        long long g;
        scanf("%lld", &g);
        for (int i = 1; i < n; i++) {
            long long x;
            scanf("%lld", &x);
            long long a = g, b = x;
            while (b > 0) {
                long long r = a % b;
                a = b;
                b = r;
            }
            g = a;
        }
        printf("%lld\n", g);
    }
    return 0;
}
