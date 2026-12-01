#include <stdio.h>

/* Prints every divisor of n in increasing order on one line, with no array. */
void print_divisors(long long n) {
    /* Loop 1, going up: every small divisor i (i * i <= n), smallest first. */
    long long i = 1;
    while (i * i <= n) {
        if (n % i == 0) {
            if (i > 1) putchar(' '); /* 1 is always printed first */
            printf("%lld", i);
        }
        i++;
    }
    /* Now i * i > n. Step back to the last i with i * i <= n. */
    i--;
    /* Loop 2, going down: the partner n / i of each small divisor, smallest first. */
    while (i >= 1) {
        /* Skip the square root: when i * i == n, the partner is i itself. */
        if (n % i == 0 && i * i != n) printf(" %lld", n / i);
        i--;
    }
    putchar('\n');
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        scanf("%lld", &n);
        print_divisors(n);
    }
    return 0;
}
