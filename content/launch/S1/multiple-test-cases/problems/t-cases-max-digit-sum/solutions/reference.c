#include <stdio.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int tc = 1; tc <= t; tc++) {
        int n;
        scanf("%d", &n);
        int best = 0;
        for (int i = 0; i < n; i++) {
            long long x;
            scanf("%lld", &x);
            int s = 0;
            long long v = x;
            while (v > 0) {
                s += v % 10;
                v /= 10;
            }
            if (s > best) {
                best = s;
            }
        }
        printf("%d\n", best);
    }
    return 0;
}
