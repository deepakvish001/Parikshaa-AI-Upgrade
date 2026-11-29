#include <stdio.h>

/* n can be up to 10^12, so everything is long long. */
long long largest_prime_factor(long long n) {
    long long answer = 1;
    while (n % 2 == 0) {
        answer = 2;
        n /= 2;
    }
    for (long long i = 3; i * i <= n; i += 2) {
        while (n % i == 0) {
            answer = i;
            n /= i;
        }
    }
    /* Whatever is left and bigger than 1 is a prime, and the biggest one. */
    if (n > 1) answer = n;
    return answer;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        scanf("%lld", &n);
        printf("%lld\n", largest_prime_factor(n));
    }
    return 0;
}
