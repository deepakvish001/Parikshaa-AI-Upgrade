#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long test_rounds(long long n, long long c) {
    long long pairs = n * (n - 1) / 2;
    if (pairs == 0) return 0;
    long long at_once = c < n / 2 ? c : n / 2;
    return (pairs + at_once - 1) / at_once;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n, c;
        scanf("%lld %lld", &n, &c);
        printf("%lld\n", test_rounds(n, c));
    }
    return 0;
}
