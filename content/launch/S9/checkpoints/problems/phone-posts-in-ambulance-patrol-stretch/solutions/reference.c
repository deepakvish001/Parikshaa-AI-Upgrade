#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Help posts stand at every multiple of k. Returns the smallest length to add to [l, r]. */
long long min_extension(long long l, long long r, long long k, long long m) {
    long long first = l / k;
    if (first * k < l) first++;
    long long last = r / k;
    if (last * k > r) last--;
    long long need = m - (last - first + 1);
    if (need <= 0) return 0;
    long long left = l - (first - 1) * k;
    long long right = (last + 1) * k - r;
    if (need == 1) return left < right ? left : right;
    return left + right + (need - 2) * k;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long l, r, k, m;
        if (scanf("%lld %lld %lld %lld", &l, &r, &k, &m) != 4) return 0;
        printf("%lld\n", min_extension(l, r, k, m));
    }
    return 0;
}
