#include <stdio.h>

/* Add the last digit, then drop it, until no digits are left.
   n can be up to 10^18, so it is a long long. The sum is at most 162. */
int digit_sum(long long n) {
    int total = 0;
    while (n > 0) {
        total += (int) (n % 10);
        n /= 10;
    }
    return total;
}

/* 0 and 1 are not prime. Then try every d with d * d <= x. */
int is_prime(int x) {
    if (x < 2) return 0;
    for (int d = 2; d * d <= x; d++) {
        if (x % d == 0) return 0;
    }
    return 1;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        scanf("%lld", &n);
        int s = digit_sum(n);
        printf("%s\n", is_prime(s) ? "LUCKY" : "PLAIN");
    }
    return 0;
}
