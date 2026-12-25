#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long batter_cups(int n, long long a, long long b, long long p, long long q) {
    if (n == 1) return a;
    long long before = a, last = b;
    for (int day = 3; day <= n; day++) {
        long long today = (p * last + q * before) % 1000000007;
        before = last;
        last = today;
    }
    return last;
}

int main(void) {
    int n;
    long long a, b, p, q;
    if (scanf("%d %lld %lld %lld %lld", &n, &a, &b, &p, &q) != 5) return 0;
    printf("%lld\n", batter_cups(n, a, b, p, q));
    return 0;
}
