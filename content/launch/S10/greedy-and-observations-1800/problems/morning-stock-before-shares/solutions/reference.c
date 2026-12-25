#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long morning_stock(int n, long long F, const long long* d, const long long* c) {
    long long need = F;
    for (int i = n - 1; i >= 0; i--) {
        long long m = need + c[i];
        need = m > 0 ? m + (m - 1) / (d[i] - 1) : 0;
        if (need > 1000000000000000LL) return -1;
    }
    return need;
}

int main(void) {
    int n;
    long long F;
    if (scanf("%d %lld", &n, &F) != 2) return 0;
    long long* d = (long long*)malloc(n * sizeof(long long));
    long long* c = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &d[i], &c[i]);
    printf("%lld\n", morning_stock(n, F, d, c));
    return 0;
}
