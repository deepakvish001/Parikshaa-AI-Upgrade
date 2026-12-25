#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 1000000007LL

static long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % M)
        if (e & 1) r = r * b % M;
    return r;
}

/* out[i] receives the answer for queries[i] */
void count_rings(int k, const int* queries, int q, long long* out) {
    int top = 0;
    for (int i = 0; i < q; i++)
        if (queries[i] > top) top = queries[i];
    long long* fact = (long long*)malloc((top + 1) * sizeof(long long));
    long long* inv = (long long*)malloc((top + 1) * sizeof(long long));
    long long* ways = (long long*)malloc((top + 1) * sizeof(long long));
    fact[0] = 1;
    for (int i = 1; i <= top; i++) fact[i] = fact[i - 1] * i % M;
    inv[top] = power(fact[top], M - 2);
    for (int i = top; i > 0; i--) inv[i - 1] = inv[i] * i % M;
    ways[0] = 1;
    long long running = 0;
    for (int n = 1; n <= top; n++) {
        if (n >= k) running = (running + ways[n - k] * inv[n - k]) % M;
        ways[n] = fact[n - 1] * running % M;
    }
    for (int i = 0; i < q; i++) out[i] = ways[queries[i]];
    free(fact);
    free(inv);
    free(ways);
}

int main(void) {
    int q, k;
    if (scanf("%d %d", &q, &k) != 2) return 0;
    int* queries = (int*)malloc(q * sizeof(int));
    long long* out = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < q; i++) scanf("%d", &queries[i]);
    count_rings(k, queries, q, out);
    for (int i = 0; i < q; i++) printf("%lld\n", out[i]);
    free(queries);
    free(out);
    return 0;
}
