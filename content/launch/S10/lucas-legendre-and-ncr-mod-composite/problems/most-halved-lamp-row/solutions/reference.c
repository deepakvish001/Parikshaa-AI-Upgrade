#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the depth and writes the lamp number. */
long long deepest_split(long long n, long long p, long long* lamp) {
    long long top = 1;
    int places = 0;
    while (top <= n / p) {
        top *= p;
        places++;
    }
    int stuck = 0;
    for (long long rest = n; stuck < places && rest % p == p - 1; rest /= p) stuck++;
    long long depth = places - stuck;
    *lamp = depth ? n % top + 1 : 0;
    return depth;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n, p, lamp;
        if (scanf("%lld %lld", &n, &p) != 2) return 0;
        long long depth = deepest_split(n, p, &lamp);
        printf("%lld %lld\n", depth, lamp);
    }
    return 0;
}
