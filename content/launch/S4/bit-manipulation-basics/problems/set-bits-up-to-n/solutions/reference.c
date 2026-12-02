#include <stdio.h>

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long n;
        scanf("%lld", &n);
        long long total = 0;
        for (int b = 0; (1LL << b) <= n; b++) {
            long long half = 1LL << b;
            long long full = (n + 1) >> (b + 1);
            long long rem = (n + 1) & ((half << 1) - 1);
            long long extra = rem > half ? rem - half : 0;
            total += full * half + extra;
        }
        printf("%lld\n", total);
    }
    return 0;
}
