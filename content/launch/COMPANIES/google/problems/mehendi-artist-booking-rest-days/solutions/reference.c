#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long larger(long long a, long long b) {
    return a > b ? a : b;
}

long long best_earnings(int n, const long long* pay) {
    long long low = -(1LL << 60);
    long long freeDay = 0, first = low, second = low, tired = low;
    for (int i = 0; i < n; i++) {
        long long f = larger(freeDay, larger(first, tired));
        long long a = freeDay + pay[i], b = first + pay[i];
        tired = second;
        freeDay = f;
        first = a;
        second = b;
    }
    return larger(larger(freeDay, first), larger(second, tired));
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* pay = malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) if (scanf("%lld", &pay[i]) != 1) return 0;
    printf("%lld\n", best_earnings(n, pay));
    free(pay);
    return 0;
}
