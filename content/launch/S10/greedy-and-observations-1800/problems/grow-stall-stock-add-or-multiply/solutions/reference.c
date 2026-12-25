#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long cheapest_stock(int n, long long m, long long k, long long C, long long* left) {
    long long paid = 0, best = -1, orders = 0;
    while (1) {
        long long total = paid + orders * C, top = 0;
        for (int i = 0; i < n; i++) {
            total += (left[i] + k - 1) / k;
            if (left[i] > top) top = left[i];
        }
        if (best < 0 || total < best) best = total;
        if (top == 0) return best;
        for (int i = 0; i < n; i++) {
            paid += (left[i] % m + k - 1) / k;
            left[i] /= m;
        }
        orders++;
    }
}

int main(void) {
    int n;
    long long m, k, C;
    if (scanf("%d %lld %lld %lld", &n, &m, &k, &C) != 4) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", cheapest_stock(n, m, k, C, a));
    return 0;
}
