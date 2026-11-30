#include <stdio.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n, k;
        scanf("%lld %lld", &n, &k);
        long long steps = 0;
        while (n > 0) {
            long long r = n % k;
            steps += r;
            n -= r;
            if (n > 0) {
                n /= k;
                steps += 1;
            }
        }
        printf("%lld\n", steps);
    }
    return 0;
}
