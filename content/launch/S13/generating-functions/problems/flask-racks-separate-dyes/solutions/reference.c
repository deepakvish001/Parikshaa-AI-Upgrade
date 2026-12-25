#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL
static long long power(long long b, long long e) {
    long long r = 1;
    for (b %= MOD; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

static void ntt(long long* a, int n, int back) {
    for (int i = 1, j = 0; i < n; i++) {
        int bit = n >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j ^= bit;
        if (i < j) {
            long long t = a[i];
            a[i] = a[j];
            a[j] = t;
        }
    }
    long long* root = (long long*)malloc((n / 2 + 1) * sizeof(long long));
    for (int len = 2; len <= n; len <<= 1) {
        int half = len / 2;
        long long w = power(3, (MOD - 1) / len);
        if (back) w = power(w, MOD - 2);
        root[0] = 1;
        for (int i = 1; i < half; i++) root[i] = root[i - 1] * w % MOD;
        for (int s = 0; s < n; s += len)
            for (int i = 0; i < half; i++) {
                long long u = a[s + i], v = a[s + i + half] * root[i] % MOD;
                a[s + i] = u + v >= MOD ? u + v - MOD : u + v;
                a[s + i + half] = u - v < 0 ? u - v + MOD : u - v;
            }
    }
    free(root);
    if (back) {
        long long f = power(n, MOD - 2);
        for (int i = 0; i < n; i++) a[i] = a[i] * f % MOD;
    }
}

/* The first keep terms of a(x) * b(x), in a new array. */
static long long* multiply(const long long* a, int na, const long long* b, int nb, int keep) {
    int n = 1;
    while (n < na + nb - 1 || n < keep) n <<= 1;
    long long* x = (long long*)calloc(n, sizeof(long long));
    long long* y = (long long*)calloc(n, sizeof(long long));
    memcpy(x, a, na * sizeof(long long));
    memcpy(y, b, nb * sizeof(long long));
    ntt(x, n, 0);
    ntt(y, n, 0);
    for (int i = 0; i < n; i++) x[i] = x[i] * y[i] % MOD;
    ntt(x, n, 1);
    free(y);
    return x;
}

static long long* back;
static int* start;

/* The numbers of allowed splits of one rack into 1, 2, ..., a groups. back[i] is 1 / i!. */
static long long* splits(int sort, int a) {
    long long* ways = (long long*)malloc((a + 1) * sizeof(long long));
    long long* sign = (long long*)malloc((a + 1) * sizeof(long long));
    for (int x = 0; x <= a; x++) {
        long long y = (x + MOD - 1) % MOD;
        long long all = sort == 1 ? x * power(y, a - 1) : power(y, a) + (a % 2 == 0 ? y : MOD - y);
        ways[x] = all % MOD * back[x] % MOD;
        sign[x] = x % 2 == 0 ? back[x] : MOD - back[x];
    }
    long long* full = multiply(ways, a + 1, sign, a + 1, a + 1);
    memcpy(ways, full + 1, a * sizeof(long long));
    free(sign);
    free(full);
    return ways;
}

/* The product over the racks l..r-1, with *len terms; start[i] is the number of flasks before rack i. */
static long long* product(const int* sort, int l, int r, int* len) {
    int flasks = start[r] - start[l];
    *len = flasks - (r - l) + 1;
    if (*len == 1) { /* only single flasks */
        long long* one = (long long*)malloc(sizeof(long long));
        one[0] = 1;
        return one;
    }
    if (r - l == 1) return splits(sort[l], flasks);
    int half = (start[l] + start[r]) / 2, mid = l + 1, na, nb;
    while (mid < r - 1 && start[mid] < half) mid++;
    long long* a = product(sort, l, mid, &na);
    long long* b = product(sort, mid, r, &nb);
    long long* p = multiply(a, na, b, nb, *len);
    free(a);
    free(b);
    return p;
}

/* Rack i has the sort sort[i] and size[i] flasks. Returns the number of ways. */
long long count_plans(long long k, int m, const int* sort, const int* size) {
    start = (int*)calloc(m + 1, sizeof(int));
    for (int i = 0; i < m; i++) start[i + 1] = start[i] + size[i];
    int flasks = start[m], len;
    back = (long long*)malloc((flasks + 1) * sizeof(long long));
    back[0] = 1;
    for (int i = 1; i <= flasks; i++) back[i] = back[i - 1] * i % MOD;
    back[flasks] = power(back[flasks], MOD - 2);
    for (int i = flasks; i > 0; i--) back[i - 1] = back[i] * i % MOD;
    long long* groups = product(sort, 0, m, &len); /* groups[i] belongs to i + m groups */
    long long dyes = 1, answer = 0;
    k %= MOD;
    for (int i = 0; i + 1 < m; i++) dyes = dyes * ((k - i + MOD) % MOD) % MOD;
    for (int i = 0; i < len; i++) {
        dyes = dyes * ((k - (i + m) + 1 + MOD) % MOD) % MOD;
        answer = (answer + groups[i] * dyes) % MOD;
    }
    free(groups);
    free(back);
    free(start);
    return answer;
}

int main(void) {
    int m;
    long long k;
    if (scanf("%d %lld", &m, &k) != 2) return 0;
    int* sort = (int*)malloc(m * sizeof(int));
    int* size = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &sort[i], &size[i]);
    printf("%lld\n", count_plans(k, m, sort, size));
    free(sort);
    free(size);
    return 0;
}
