#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int down(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x < y) - (x > y);
}

/* Return the expected points modulo 1000000007. score may be reordered. */
long long expected_board(int n, int k, long long* score) {
    const long long mod = 1000000007LL;
    long long* inv = (long long*)malloc((n + 2) * sizeof(long long));
    inv[1] = 1;
    for (int i = 2; i <= n; i++) inv[i] = (mod - mod / i) * inv[mod % i] % mod;
    qsort(score, n, sizeof(long long), down);
    long long total = 0;
    int m = n;
    for (int i = n - 1; i >= 0; i--) {
        if (i == n - 1 || score[i] != score[i + 1]) m = i + 1;
        total = (total + score[i] * (k < m ? k : m) % mod * inv[m]) % mod;
    }
    free(inv);
    return total;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    long long* score = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &score[i]);
    printf("%lld\n", expected_board(n, k, score));
    free(score);
    return 0;
}
