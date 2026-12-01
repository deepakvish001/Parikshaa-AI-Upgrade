#include <stdio.h>

/* Reduce k first, add, then fix the sign of C's % with (x % m + m) % m. */
int main(void) {
    int n;
    long long m;
    if (scanf("%d %lld", &n, &m) != 2) return 0;
    long long pos = 0;
    for (int i = 0; i < n; i++) {
        long long k;
        if (scanf("%lld", &k) != 1) return 0;
        pos = ((pos + k % m) % m + m) % m;
        printf("%lld\n", pos);
    }
    return 0;
}
