#include <stdio.h>

#define MOD 1000000007LL

/* Return T(n) % MOD, where T(0) = 0, T(1) = 1, T(2) = 1, T(n) = T(n - 1) + T(n - 2) + T(n - 3).
   n can be 10^5: plain recursion is far too slow. Use a loop that keeps only the last three values,
   and take % MOD after every addition. */
long long trib_mod(int n) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        printf("%lld\n", trib_mod(n));
    }
    return 0;
}
