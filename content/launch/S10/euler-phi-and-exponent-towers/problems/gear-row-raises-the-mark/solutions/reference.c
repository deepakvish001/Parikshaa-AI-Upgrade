#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long cut(long long v, long long phi) {
    return v < phi ? v : v % phi + phi;
}

/* jobs holds 4 numbers a job: 1 i e 0, or 2 l r x. Writes the answers and returns their count. */
int run_gears(long long m, int n, const long long* gears, int q, const long long* jobs, long long* out) {
    long long phi = m, rest = m;
    for (long long p = 2; p * p <= rest; p++) {
        if (rest % p != 0) continue;
        while (rest % p == 0) rest /= p;
        phi -= phi / p;
    }
    if (rest > 1) phi -= phi / rest;
    int size = 1;
    while (size < n) size *= 2;
    long long* tree = (long long*)malloc(2 * size * sizeof(long long));
    for (int i = 0; i < 2 * size; i++) tree[i] = cut(1, phi);
    for (int i = 0; i < n; i++) tree[size + i] = cut(gears[i], phi);
    for (int i = size - 1; i > 0; i--) tree[i] = cut(tree[2 * i] * tree[2 * i + 1], phi);
    int count = 0;
    for (int j = 0; j < q; j++) {
        const long long* job = jobs + 4 * j;
        if (job[0] == 1) {
            int i = size + (int)job[1] - 1;
            tree[i] = cut(job[2], phi);
            while (i > 1) {
                i /= 2;
                tree[i] = cut(tree[2 * i] * tree[2 * i + 1], phi);
            }
        } else {
            long long power = cut(1, phi);
            for (int lo = size + (int)job[1] - 1, hi = size + (int)job[2]; lo < hi; lo /= 2, hi /= 2) {
                if (lo & 1) power = cut(power * tree[lo++], phi);
                if (hi & 1) power = cut(power * tree[--hi], phi);
            }
            long long value = 1 % m, base = job[3];
            while (power > 0) {
                if (power & 1) value = value * base % m;
                base = base * base % m;
                power >>= 1;
            }
            out[count++] = value;
        }
    }
    free(tree);
    return count;
}

int main(void) {
    long long m;
    int n, q;
    if (scanf("%lld %d %d", &m, &n, &q) != 3) return 0;
    long long* gears = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &gears[i]);
    long long* jobs = (long long*)calloc(4 * q, sizeof(long long));
    long long* out = (long long*)malloc(q * sizeof(long long));
    for (int j = 0; j < q; j++) {
        long long* job = jobs + 4 * j;
        scanf("%lld %lld %lld", &job[0], &job[1], &job[2]);
        if (job[0] == 2) scanf("%lld", &job[3]);
    }
    int count = run_gears(m, n, gears, q, jobs, out);
    for (int i = 0; i < count; i++) printf("%lld\n", out[i]);
    free(gears);
    free(jobs);
    free(out);
    return 0;
}
