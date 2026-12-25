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

/* Writes the value of party i into out[i]. */
void decide_chances(int n, int t, const int* w, const int* c, long long* out) {
    long long share = power(100, MOD - 2);
    int sure = 0, total = 0, top = 0;
    for (int i = 0; i < n; i++) {
        total += w[i];
        if (c[i] == 100) sure += w[i];
    }
    long long* table = (long long*)calloc(total + 1, sizeof(long long));
    long long* rest = (long long*)calloc(total + 1, sizeof(long long));
    table[0] = 1;
    for (int i = 0; i < n; i++) {
        if (c[i] == 100) continue;
        long long yes = c[i] * share % MOD, no = (1 - yes + MOD) % MOD;
        top += w[i];
        for (int s = top; s >= 0; s--) table[s] = (table[s] * no + (s >= w[i] ? table[s - w[i]] * yes : 0)) % MOD;
    }
    int gap = t - sure;
    for (int i = 0; i < n; i++) {
        long long sum = 0;
        if (c[i] == 100) {
            for (int s = gap > 0 ? gap : 0; s < gap + w[i] && s <= total; s++) sum = (sum + table[s]) % MOD;
        } else {
            long long yes = c[i] * share % MOD, back = power((1 - yes + MOD) % MOD, MOD - 2);
            for (int s = 0; s < gap; s++) {
                long long old = table[s] - (s >= w[i] ? yes * rest[s - w[i]] % MOD : 0);
                rest[s] = (old + MOD) % MOD * back % MOD;
                if (s >= gap - w[i]) sum = (sum + rest[s]) % MOD;
            }
        }
        out[i] = sum;
    }
    free(table);
    free(rest);
}

int main(void) {
    int n, t;
    if (scanf("%d %d", &n, &t) != 2) return 0;
    int* w = (int*)malloc(n * sizeof(int));
    int* c = (int*)malloc(n * sizeof(int));
    long long* out = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d %d", &w[i], &c[i]);
    decide_chances(n, t, w, c, out);
    for (int i = 0; i < n; i++) printf("%lld ", out[i]);
    printf("\n");
    free(w);
    free(c);
    free(out);
    return 0;
}
