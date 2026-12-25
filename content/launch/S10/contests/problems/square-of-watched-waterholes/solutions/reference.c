#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL
static long long value_[1 << 18], lazy_[1 << 18];
static int size_;

static long long power(long long a, long long e) {
    long long out = 1;
    for (; e; e >>= 1, a = a * a % MOD)
        if (e & 1) out = out * a % MOD;
    return out;
}

static void scale(int count, long long factor) {
    for (int node = size_ + count; node > 1;) {
        if (node & 1) {
            value_[node - 1] = value_[node - 1] * factor % MOD;
            lazy_[node - 1] = lazy_[node - 1] * factor % MOD;
        }
        node >>= 1;
        value_[node] = (value_[2 * node] + value_[2 * node + 1]) % MOD * lazy_[node] % MOD;
    }
}

/* Patrol i watches l[i]..r[i] with p[i] percent. Return the expected grant modulo 998244353. */
long long expected_grant(int n, int m, const int* l, const int* r, const int* p) {
    static int start_head[50005], end_head[50005], start_next[50005], end_next[50005];
    long long hundred = power(100, MOD - 2), keep[100], back[100];
    for (int c = 1; c < 100; c++) {
        keep[c] = (100 - c) * hundred % MOD;
        back[c] = power(keep[c], MOD - 2);
    }
    for (int y = 0; y <= n + 1; y++) start_head[y] = end_head[y] = -1;
    for (int i = 0; i < m; i++) {
        start_next[i] = start_head[l[i]];
        start_head[l[i]] = i;
        end_next[i] = end_head[r[i] + 1];
        end_head[r[i] + 1] = i;
    }
    size_ = 1;
    while (size_ <= n) size_ *= 2;
    for (int i = 0; i < 2 * size_; i++) value_[i] = 0, lazy_[i] = 1;
    long long alone = 1, single = 0, pairs = 0;
    for (int y = 1; y <= n; y++) {
        long long before = alone;
        for (int i = start_head[y]; i >= 0; i = start_next[i]) alone = alone * keep[p[i]] % MOD;
        for (int i = end_head[y]; i >= 0; i = end_next[i]) alone = alone * back[p[i]] % MOD;
        if (y > 1) {
            int node = size_ + y - 2;
            value_[node] = before;
            for (node >>= 1; node; node >>= 1)
                value_[node] = (value_[2 * node] + value_[2 * node + 1]) % MOD * lazy_[node] % MOD;
        }
        for (int i = end_head[y]; i >= 0; i = end_next[i])
            if (l[i] > 1) scale(l[i] - 1, back[p[i]]);
        for (int i = start_head[y]; i >= 0; i = start_next[i])
            if (y > 1) scale(y - 1, keep[p[i]]);
        single = (single + alone) % MOD;
        pairs = (pairs + value_[1]) % MOD;
    }
    long long all = (long long)n * n % MOD;
    return ((all - 2LL * n * single % MOD + single + 2 * pairs) % MOD + MOD) % MOD;
}

int main(void) {
    static int l[50005], r[50005], p[50005];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d %d", &l[i], &r[i], &p[i]);
    printf("%lld\n", expected_grant(n, m, l, r, p));
    return 0;
}
