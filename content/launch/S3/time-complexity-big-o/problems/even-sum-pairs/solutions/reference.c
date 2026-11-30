#include <stdio.h>

/* Two numbers have an even sum exactly when they have the same parity.
   The answer can be about 2 * 10^10, so the counts and the answer are long long. */
int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long even = 0, odd = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        if (scanf("%lld", &x) != 1) return 0;
        if (x % 2 == 0) even++;
        else odd++;
    }
    long long pairs = even * (even - 1) / 2 + odd * (odd - 1) / 2;
    printf("%lld\n", pairs);
    return 0;
}
