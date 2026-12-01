#include <stdio.h>

/* long long for a, b and L: the product a * b is made in 64 bits and fits (|a * b| <= 4 * 10^18). */
int main(void) {
    int n;
    long long L;
    if (scanf("%d %lld", &n, &L) != 2) return 0;
    int yes = 0;
    for (int i = 0; i < n; i++) {
        long long a, b;
        if (scanf("%lld %lld", &a, &b) != 2) return 0;
        if (a * b <= L) {
            yes++;
            fputs("YES\n", stdout);
        } else {
            fputs("NO\n", stdout);
        }
    }
    printf("%d\n", yes);
    return 0;
}
