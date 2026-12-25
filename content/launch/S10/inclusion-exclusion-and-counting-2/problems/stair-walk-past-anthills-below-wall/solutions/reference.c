#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

static long long fact[200001], inverse[200001];

static long long good(int ax, int ay, int bx, int by) {
    int east = bx - ax, north = by - ay, steps = east + north;
    long long ways = fact[steps] * inverse[east] % MOD * inverse[north] % MOD;
    int low = by - ax - 1;
    if (low >= 0) ways -= fact[steps] * inverse[low] % MOD * inverse[steps - low] % MOD;
    return (ways + MOD) % MOD;
}

static int by_point(const void* a, const void* b) {
    const int* p = (const int*)a;
    const int* q = (const int*)b;
    return p[0] != q[0] ? p[0] - q[0] : p[1] - q[1];
}

long long count_walks(int n, int m, int k, int hills[][2]) {
    int top = n + m;
    fact[0] = 1;
    for (int i = 1; i <= top; i++) fact[i] = fact[i - 1] * i % MOD;
    long long result = 1, base = fact[top];
    for (long long e = MOD - 2; e > 0; e >>= 1, base = base * base % MOD)
        if (e & 1) result = result * base % MOD;
    inverse[top] = result;
    for (int i = top; i > 0; i--) inverse[i - 1] = inverse[i] * i % MOD;
    qsort(hills, k, sizeof(hills[0]), by_point);
    hills[k][0] = n;
    hills[k][1] = m;
    static long long first[1501];
    for (int i = 0; i <= k; i++) {
        int x = hills[i][0], y = hills[i][1];
        long long value = good(0, 0, x, y);
        for (int j = 0; j < i; j++) {
            if (hills[j][1] <= y) value = (value - first[j] * good(hills[j][0], hills[j][1], x, y)) % MOD;
        }
        first[i] = (value + MOD) % MOD;
    }
    return first[k];
}

int main(void) {
    static int hills[1501][2];
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    for (int i = 0; i < k; i++) scanf("%d %d", &hills[i][0], &hills[i][1]);
    printf("%lld\n", count_walks(n, m, k, hills));
    return 0;
}
