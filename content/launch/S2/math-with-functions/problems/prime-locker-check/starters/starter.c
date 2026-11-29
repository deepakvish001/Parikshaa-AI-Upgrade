#include <stdio.h>

/* Return 1 if n is prime, else 0.
   Tip: try i = 2, 3, 4, ... while i * i <= n (make i a long long). */
int is_prime(long long n) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        scanf("%lld", &n);
        printf("%s\n", is_prime(n) ? "YES" : "NO");
    }
    return 0;
}
