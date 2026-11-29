#include <stdio.h>

/* Print every divisor of n in increasing order on one line, then a newline.
   Loop 1: i goes up while i * i <= n. Loop 2: i comes back down and prints n / i. */
void print_divisors(long long n) {
    /* TODO: your code here */
    printf("0\n");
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
