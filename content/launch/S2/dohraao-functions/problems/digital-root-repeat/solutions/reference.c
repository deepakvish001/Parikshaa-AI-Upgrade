#include <stdio.h>

long long digit_sum(long long n) {
    long long total = 0;
    while (n > 0) {
        total += n % 10;
        n /= 10;
    }
    return total;
}

/* Keep replacing n by its digit sum while it has two or more digits. */
void solve(long long n) {
    int steps = 0;
    while (n >= 10) {
        n = digit_sum(n);
        steps++;
    }
    printf("%lld %d\n", n, steps);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        scanf("%lld", &n);
        solve(n);
    }
    return 0;
}
