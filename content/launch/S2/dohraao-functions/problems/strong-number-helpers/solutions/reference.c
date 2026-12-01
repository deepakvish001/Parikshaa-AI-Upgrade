#include <stdio.h>

long long factorial(int d) {
    long long result = 1;
    for (int k = 2; k <= d; k++) result *= k;
    return result;
}

long long digit_factorial_sum(long long n) {
    long long total = 0;
    while (n > 0) {
        total += factorial((int) (n % 10));
        n /= 10;
    }
    return total;
}

int is_strong(long long n) {
    return digit_factorial_sum(n) == n;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        scanf("%lld", &n);
        printf("%s\n", is_strong(n) ? "YES" : "NO");
    }
    return 0;
}
