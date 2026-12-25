#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long count_days(long long a, long long b, int p, int x) {
    static int where[1000001];
    int divisors[256], m = 0;
    for (int d = 1; d <= x; d++)
        if (x % d == 0) where[d] = m, divisors[m++] = d;
    static long long open[64][256];
    int rows = 1;
    for (int i = 0; i < m; i++) open[0][i] = i == 0;
    long long total = 0, limits[2] = {b + 1, a};
    for (int side = 0; side < 2; side++) {
        long long limit = limits[side], found = 0;
        int digits[64], length = 0;
        for (; limit; limit /= p) digits[length++] = limit % p;
        for (; rows < length; rows++)
            for (int i = 0; i < m; i++) {
                open[rows][i] = 0;
                for (int s = 0; s <= i; s++)
                    if (divisors[s] <= p && divisors[i] % divisors[s] == 0)
                        open[rows][i] += open[rows - 1][where[divisors[i] / divisors[s]]];
            }
        int need = x;
        for (int rest = length - 1; rest >= 0; rest--) {
            int digit = digits[rest];
            for (int s = 0; s < m && divisors[s] <= digit; s++)
                if (need % divisors[s] == 0) found += open[rest][where[need / divisors[s]]];
            if (need % (digit + 1)) break;
            need /= digit + 1;
        }
        total += side == 0 ? found : -found;
    }
    return total;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long a, b;
        int p, x;
        scanf("%lld %lld %d %d", &a, &b, &p, &x);
        printf("%lld\n", count_days(a, b, p, x));
    }
    return 0;
}
