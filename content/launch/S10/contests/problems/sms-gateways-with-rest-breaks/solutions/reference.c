#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long sent_by(long long t, long long k, int n, const long long* gates) {
    long long total = 0;
    for (int i = 0; i < n; i++) {
        long long a = gates[3 * i], c = gates[3 * i + 1], r = gates[3 * i + 2];
        long long cycle = c * a + r;
        long long full = t / cycle;
        long long part = (t - full * cycle) / a;
        total += full * c + (part < c ? part : c);
        if (total >= k) break;
    }
    return total;
}

/* gates holds a, c, r of each gateway, one after another. */
long long earliest_time(long long k, int n, const long long* gates) {
    long long low = 0;
    long long high = k * gates[0] + (k - 1) / gates[1] * gates[2];
    while (high - low > 1) {
        long long mid = low + (high - low) / 2;
        if (sent_by(mid, k, n, gates) >= k) high = mid;
        else low = mid;
    }
    return high;
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long* gates = (long long*)malloc(sizeof(long long) * 3 * n);
    for (int i = 0; i < 3 * n; i++) scanf("%lld", &gates[i]);
    printf("%lld\n", earliest_time(k, n, gates));
    free(gates);
    return 0;
}
