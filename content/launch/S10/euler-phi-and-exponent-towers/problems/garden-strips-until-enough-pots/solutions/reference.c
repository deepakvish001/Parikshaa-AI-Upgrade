#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Write one K into answer for each value in pots. */
void plots_needed(long long n, int q, const long long* pots, long long* answer) {
    static long long ds[7000], phis[7000];
    int size = 1;
    ds[0] = 1;
    phis[0] = 1;
    long long rest = n;
    for (long long p = 2; rest > 1; p++) {
        if (p * p > rest) p = rest;
        if (rest % p != 0) continue;
        int old = size;
        long long power = 1, weight = p - 1;
        while (rest % p == 0) {
            rest /= p;
            power *= p;
            for (int i = 0; i < old; i++) {
                ds[size] = ds[i] * power;
                phis[size] = phis[i] * weight;
                size++;
            }
            weight *= p;
        }
    }
    for (int j = 0; j < q; j++) {
        long long s = pots[j], lo = 1, hi = s;
        while (lo < hi) {
            long long mid = (lo + hi) / 2;
            long long total = 0;
            for (int i = 0; i < size && total < s; i++) total += phis[i] * (mid / ds[i]);
            if (total >= s) hi = mid;
            else lo = mid + 1;
        }
        answer[j] = lo;
    }
}

int main(void) {
    long long n, pots[20], answer[20];
    int q;
    if (scanf("%lld %d", &n, &q) != 2) return 0;
    for (int i = 0; i < q; i++) scanf("%lld", &pots[i]);
    plots_needed(n, q, pots, answer);
    for (int i = 0; i < q; i++) printf("%lld\n", answer[i]);
    return 0;
}
