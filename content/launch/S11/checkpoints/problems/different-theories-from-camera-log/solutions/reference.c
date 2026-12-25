#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* log holds the n place codes. Returns the count modulo 1000000007. */
long long count_theories(int n, const int* log) {
    const long long mod = 1000000007;
    static long long end[100001];
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int code = log[i];
        long long fresh = (1 + total - end[code] + mod) % mod;
        total = (total - end[code] + fresh + mod) % mod;
        end[code] = fresh;
    }
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* log = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &log[i]);
    printf("%lld\n", count_theories(n, log));
    free(log);
    return 0;
}
