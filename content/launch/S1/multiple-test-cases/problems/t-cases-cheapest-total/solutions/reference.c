#include <stdio.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n, a, b;
        scanf("%lld %lld %lld", &n, &a, &b);
        long long pack = b < 3 * a ? b : 3 * a;
        long long cost = (n / 3) * pack + (n % 3) * a;
        printf("%lld\n", cost);
    }
    return 0;
}
