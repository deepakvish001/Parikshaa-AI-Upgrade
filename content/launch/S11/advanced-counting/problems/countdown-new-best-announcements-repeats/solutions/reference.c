#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value_down(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x < y) - (x > y);
}

/* n ratings, exactly k shouts. Returns the number of different orders modulo 1000000007. */
long long count_orders(int n, int k, const int* rating) {
    const long long mod = 1000000007LL;
    long long* fact = (long long*)malloc((n + 1) * sizeof(long long));
    long long* inv = (long long*)malloc((n + 1) * sizeof(long long));
    fact[0] = 1;
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % mod;
    long long r = 1, b = fact[n], e = mod - 2;
    while (e > 0) {
        if (e & 1) r = r * b % mod;
        b = b * b % mod;
        e >>= 1;
    }
    inv[n] = r;
    for (int i = n; i >= 1; i--) inv[i - 1] = inv[i] * i % mod;
    int* sorted = (int*)malloc(n * sizeof(int));
    memcpy(sorted, rating, n * sizeof(int));
    qsort(sorted, n, sizeof(int), by_value_down);
    long long* ways = (long long*)calloc(k + 1, sizeof(long long));
    ways[0] = 1;
    int placed = 0;
    for (int i = 0; i < n;) {
        int j = i;
        while (j < n && sorted[j] == sorted[i]) j++;
        int c = j - i;
        int a = placed + c - 1;
        long long front = fact[a] * inv[c - 1] % mod * inv[a - c + 1] % mod;
        long long other = c > a ? 0 : fact[a] * inv[c] % mod * inv[a - c] % mod;
        placed += c;
        int top = k < placed ? k : placed;
        for (int s = top; s >= 1; s--) ways[s] = (ways[s] * other + ways[s - 1] * front) % mod;
        ways[0] = 0;
        i = j;
    }
    long long answer = ways[k];
    free(fact);
    free(inv);
    free(sorted);
    free(ways);
    return answer;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* rating = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &rating[i]);
    printf("%lld\n", count_orders(n, k, rating));
    free(rating);
    return 0;
}
