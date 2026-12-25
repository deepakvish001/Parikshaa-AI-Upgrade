#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long cheapest_pens(long long n, long long a, long long m, long long b, long long s) {
    long long best = n * a;
    long long tries[2] = {n / m, (n + m - 1) / m};
    for (int i = 0; i < 2; i++) {
        long long packs = tries[i] < s ? tries[i] : s;
        long long rest = n - packs * m;
        long long cost = packs * b + (rest > 0 ? rest : 0) * a;
        if (cost < best) best = cost;
    }
    return best;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n, a, m, b, s;
        if (scanf("%lld %lld %lld %lld %lld", &n, &a, &m, &b, &s) != 5) return 0;
        printf("%lld\n", cheapest_pens(n, a, m, b, s));
    }
    return 0;
}
