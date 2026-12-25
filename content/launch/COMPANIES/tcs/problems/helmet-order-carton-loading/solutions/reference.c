#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long cheapest_order(long long n, long long s, long long k, long long c, long long m, long long f) {
    long long full = n / k < m ? n / k : m;
    long long up = (n + k - 1) / k < m ? (n + k - 1) / k : m;
    long long tries[4] = {0, m > 0 ? 1 : 0, full, up};
    long long best = n * s;
    for (int i = 0; i < 4; i++) {
        long long x = tries[i];
        long long left = n - x * k > 0 ? n - x * k : 0;
        long long cost = x * c + left * s;
        if (x > 0) cost += f;
        if (cost < best) best = cost;
    }
    return best;
}

int main(void) {
    long long n, s, k, c, m, f;
    if (scanf("%lld %lld %lld %lld %lld %lld", &n, &s, &k, &c, &m, &f) != 6) return 0;
    printf("%lld\n", cheapest_order(n, s, k, c, m, f));
    return 0;
}
