#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

static long long power(long long base, long long exp) {
    long long result = 1;
    while (exp > 0) {
        if (exp & 1) result = result * base % MOD;
        base = base * base % MOD;
        exp >>= 1;
    }
    return result;
}

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

/* Place i (2..n) is joined to parent[i] by a road of length[i]. Return the value modulo 1000000007. */
long long evening_ride(int n, long long k, const int* parent, const long long* length) {
    long long* size = (long long*)malloc((n + 1) * sizeof(long long));
    long long* depth = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i <= n; i++) size[i] = 1;
    for (int i = n; i >= 2; i--) size[parent[i]] += size[i];
    long long share = power(n, MOD - 2);
    long long roads = 0;
    for (int i = 2; i <= n; i++) {
        depth[i] = depth[parent[i]] + length[i];
        long long needed = (1 - power((n - size[i]) * share % MOD, k) + MOD) % MOD;
        roads = (roads + length[i] * needed) % MOD;
    }
    qsort(depth + 1, n, sizeof(long long), by_value);
    long long farthest = 0, below = 0;
    for (int count = 1; count <= n; count++) {
        long long here = power(count * share % MOD, k);
        farthest = (farthest + depth[count] % MOD * ((here - below + MOD) % MOD)) % MOD;
        below = here;
    }
    free(size);
    free(depth);
    return (2 * roads - farthest + MOD) % MOD;
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    long long* length = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 2; i <= n; i++) scanf("%d %lld", &parent[i], &length[i]);
    printf("%lld\n", evening_ride(n, k, parent, length));
    free(parent);
    free(length);
    return 0;
}
