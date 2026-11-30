#include <stdio.h>

int is_prime(long long n) {
    if (n < 2) return 0;
    if (n % 2 == 0) return n == 2;
    for (long long i = 3; i * i <= n; i += 2) {
        if (n % i == 0) return 0;
    }
    return 1;
}

int is_twin_start(long long n) {
    return is_prime(n) && is_prime(n + 2);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        scanf("%lld", &n);
        printf("%s\n", is_twin_start(n) ? "YES" : "NO");
    }
    return 0;
}
