#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long larger(long long x, long long y) { return x > y ? x : y; }

long long best_run(int n, const int* profit) {
    const long long low = -1000000000000000000LL;
    long long plain = low, used = low, best = low;
    for (int i = 0; i < n; i++) {
        long long p = profit[i];
        used = larger(2 * p, larger(plain + 2 * p, used + p));
        plain = larger(p, plain + p);
        best = larger(best, larger(plain, used));
    }
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* profit = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &profit[i]);
    printf("%lld\n", best_run(n, profit));
    free(profit);
    return 0;
}
