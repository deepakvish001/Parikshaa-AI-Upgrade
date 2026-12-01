#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, k;
    long long m, r;
    if (scanf("%d %d %lld %lld", &n, &k, &m, &r) != 4) return 0;
    long long *p = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &p[i]);
    long long s = 0;   /* the window total, 64-bit */
    int count = 0;
    for (int i = 0; i < n; i++) {
        s += p[i];
        if (i >= k) s -= p[i - k];
        if (i >= k - 1) {
            long long rem = ((s % m) + m) % m;   /* C % keeps the sign of s */
            if (rem == r) count++;
        }
    }
    printf("%d\n", count);
    free(p);
    return 0;
}
