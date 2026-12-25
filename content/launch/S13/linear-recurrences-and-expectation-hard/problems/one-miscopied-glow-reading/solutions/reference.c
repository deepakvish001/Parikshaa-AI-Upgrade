#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL
static long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

static long long predict(int r, const long long* rule, const long long* g, int n) {
    long long sum = 0;
    for (int j = 0; j < r; j++) sum = (sum + rule[j] * g[n - 1 - j]) % MOD;
    return sum;
}

/* Berlekamp-Massey on the first `size` readings; returns the number of weights, or -1 if it is above k. */
static int shortest_rule(const long long* g, int size, int k, long long* rule) {
    long long* old = (long long*)calloc(size + 1, sizeof(long long));
    long long* fix = (long long*)calloc(size + 1, sizeof(long long));
    long long old_miss = 0;
    int old_at = 0, old_size = 0, r = 0;
    for (int n = 0; n < size && r <= k; n++) {
        long long miss = (predict(r, rule, g, n) - g[n] + MOD) % MOD;
        if (miss == 0) continue;
        if (r == 0) {
            r = n + 1;
            memset(rule, 0, r * sizeof(long long));
            old_at = n;
            old_miss = miss;
            continue;
        }
        long long f = miss * power(old_miss, MOD - 2) % MOD;
        int shift = n - old_at, longer = shift + old_size > r;
        int total = longer ? shift + old_size : r;
        memset(fix, 0, total * sizeof(long long));
        fix[shift - 1] = f;
        for (int j = 0; j < old_size; j++) fix[shift + j] = (MOD - f) * old[j] % MOD;
        for (int j = 0; j < r; j++) fix[j] = (fix[j] + rule[j]) % MOD;
        if (longer) {
            memcpy(old, rule, r * sizeof(long long));
            old_size = r;
            old_at = n;
            old_miss = miss;
        }
        memcpy(rule, fix, total * sizeof(long long));
        r = total;
    }
    free(old);
    free(fix);
    return r <= k ? r : -1;
}

/* Works if the first half is clean: writes the index of the wrong reading (-1: none) and its true value. */
static int repair(int k, const long long* readings, int* place, long long* value) {
    long long* g = (long long*)malloc(6 * k * sizeof(long long));
    long long* rule = (long long*)calloc(3 * k + 1, sizeof(long long));
    memcpy(g, readings, 6 * k * sizeof(long long));
    int r = shortest_rule(g, 3 * k, k, rule);
    int good = r >= 0 && (r == 0 || rule[r - 1] != 0);
    *place = -1;
    for (int n = 3 * k; n < 6 * k && good; n++) {
        long long expected = predict(r, rule, g, n);
        if (expected == g[n]) continue;
        if (*place >= 0) good = 0;
        *place = n;
        *value = g[n] = expected;
    }
    free(g);
    free(rule);
    return good;
}

/* Returns the place and writes the true value, or returns 0 if nothing is wrong. */
int find_mistake(int k, const long long* readings, long long* value) {
    int place;
    if (repair(k, readings, &place, value)) return place + 1;
    long long* turned = (long long*)malloc(6 * k * sizeof(long long));
    for (int i = 0; i < 6 * k; i++) turned[i] = readings[6 * k - 1 - i];
    repair(k, turned, &place, value);
    free(turned);
    return 6 * k - place;
}

int main(void) {
    int k;
    if (scanf("%d", &k) != 1) return 0;
    long long* readings = (long long*)malloc(6 * k * sizeof(long long));
    for (int i = 0; i < 6 * k; i++) scanf("%lld", &readings[i]);
    long long value = 0;
    int place = find_mistake(k, readings, &value);
    if (place == 0) printf("0\n");
    else printf("%d %lld\n", place, value);
    free(readings);
    return 0;
}
