#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the fewest seconds to scan B books. */
long long fastest_checkout(int m, const long long* t, long long B, long long c, long long r) {
    long long quick = t[0];
    for (int i = 1; i < m; i++)
        if (t[i] < quick) quick = t[i];
    long long low = 0, high = B * quick + (B - 1) / c * r;
    while (high - low > 1) {
        long long mid = (low + high) / 2;
        long long books = 0;
        for (int i = 0; i < m && books < B; i++) {
            long long block = c * t[i] + r;
            long long full = mid / block;
            long long rest = (mid - full * block) / t[i];
            books += full * c + (rest < c ? rest : c);
        }
        if (books >= B) high = mid;
        else low = mid;
    }
    return high;
}

int main(void) {
    int m;
    long long B, c, r;
    if (scanf("%d %lld %lld %lld", &m, &B, &c, &r) != 4) return 0;
    long long* t = (long long*)malloc(m * sizeof(long long));
    for (int i = 0; i < m; i++) scanf("%lld", &t[i]);
    printf("%lld\n", fastest_checkout(m, t, B, c, r));
    free(t);
    return 0;
}
