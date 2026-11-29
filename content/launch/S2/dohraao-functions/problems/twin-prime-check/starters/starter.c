#include <stdio.h>

/* Return 1 if n is prime, else 0. Remember: 1 is not prime. */
int is_prime(long long n) {
    /* TODO: your code here */
    return 0;
}

/* Return 1 if n and n + 2 are both prime, else 0. Tip: use is_prime twice. */
int is_twin_start(long long n) {
    /* TODO: your code here */
    return 0;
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
