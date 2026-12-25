#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
static int parent[20001], members[20001];
static long long shift_[20001], low_[20001], high_[20001];
static int find_root(int x, long long* s) {
    *s = 0;
    while (parent[x] != x) { *s += shift_[x]; x = parent[x]; }
    return x;
}
static long long inverse_of(long long x) {
    long long r = 1, e = MOD - 2;
    x %= MOD;
    for (; e; e >>= 1, x = x * x % MOD)
        if (e & 1) r = r * x % MOD;
    return r;
}
/* lo[i], hi[i] for coins 1..n; reports holds q rows a, b, d. Write one number per report into out, -1 if thrown away. */
void weight_lists(int n, const long long* lo, const long long* hi, int q, const int* reports, long long* out) {
    long long total = 1;
    for (int i = 1; i <= n; i++) {
        parent[i] = i;
        members[i] = 1;
        shift_[i] = 0;
        low_[i] = lo[i];
        high_[i] = hi[i];
        total = total * (hi[i] - lo[i] + 1) % MOD;
    }
    for (int t = 0; t < q; t++) {
        const int* r = reports + 3 * t;
        long long pa, pb;
        int ra = find_root(r[0], &pa);
        int rb = find_root(r[1], &pb);
        if (ra == rb) {
            out[t] = pb - pa == r[2] ? total : -1;
            continue;
        }
        long long w = pa + r[2] - pb;
        long long left = low_[ra] > low_[rb] - w ? low_[ra] : low_[rb] - w;
        long long right = high_[ra] < high_[rb] - w ? high_[ra] : high_[rb] - w;
        if (left > right) {
            out[t] = -1;
            continue;
        }
        total = total * ((right - left + 1) % MOD) % MOD * inverse_of(high_[ra] - low_[ra] + 1) % MOD;
        total = total * inverse_of(high_[rb] - low_[rb] + 1) % MOD;
        if (members[ra] < members[rb]) {
            int s = ra; ra = rb; rb = s;
            left += w;
            right += w;
            w = -w;
        }
        parent[rb] = ra;
        shift_[rb] = w;
        members[ra] += members[rb];
        low_[ra] = left;
        high_[ra] = right;
        out[t] = total;
    }
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long* lo = (long long*)calloc(n + 1, sizeof(long long));
    long long* hi = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++)
        if (scanf("%lld %lld", &lo[i], &hi[i]) != 2) return 0;
    int* reports = (int*)calloc((size_t)q * 3, sizeof(int));
    for (int i = 0; i < 3 * q; i++)
        if (scanf("%d", &reports[i]) != 1) return 0;
    long long* out = (long long*)calloc(q, sizeof(long long));
    weight_lists(n, lo, hi, q, reports, out);
    for (int t = 0; t < q; t++) {
        if (out[t] < 0) puts("NO");
        else printf("%lld\n", out[t]);
    }
    free(lo);
    free(hi);
    free(reports);
    free(out);
    return 0;
}
