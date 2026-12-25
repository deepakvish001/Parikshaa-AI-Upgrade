#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Buyer i is (mask[i], need[i]), question j is (g[j], v[j]). Writes q answers to out. */
void what_if(int k, const long long* stock, int n, const int* mask, const long long* need,
             int q, const int* g, const long long* v, long long* out) {
    int size = 1 << k;
    long long* inside = (long long*)calloc(size, sizeof(long long));
    long long* have = (long long*)calloc(size, sizeof(long long));
    long long total = 0, without[20], with_it[20];
    for (int i = 0; i < n; i++) {
        inside[mask[i]] += need[i];
        total += need[i];
    }
    for (int b = 0; b < k; b++)
        for (int c = 0; c < size; c++)
            if (c >> b & 1) {
                inside[c] += inside[c ^ (1 << b)];
                have[c] = have[c ^ (1 << b)] + stock[b];
            }
    for (int b = 0; b < k; b++) {
        without[b] = with_it[b] = 4000000000000000000LL;
        for (int c = 0; c < size; c++) {
            long long value = have[c] + total - inside[c];
            if (c >> b & 1) {
                if (value - stock[b] < with_it[b]) with_it[b] = value - stock[b];
            } else if (value < without[b]) {
                without[b] = value;
            }
        }
    }
    for (int j = 0; j < q; j++) {
        long long other = with_it[g[j]] + v[j];
        out[j] = without[g[j]] < other ? without[g[j]] : other;
    }
    free(inside);
    free(have);
}

int main(void) {
    int k, n, q;
    if (scanf("%d %d %d", &k, &n, &q) != 3) return 0;
    long long stock[20];
    for (int b = 0; b < k; b++) scanf("%lld", &stock[b]);
    int* mask = (int*)malloc(n * sizeof(int));
    long long* need = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d %lld", &mask[i], &need[i]);
    int* g = (int*)malloc(q * sizeof(int));
    long long* v = (long long*)malloc(q * sizeof(long long));
    for (int j = 0; j < q; j++) scanf("%d %lld", &g[j], &v[j]);
    long long* out = (long long*)malloc(q * sizeof(long long));
    what_if(k, stock, n, mask, need, q, g, v, out);
    for (int j = 0; j < q; j++) printf("%lld\n", out[j]);
    return 0;
}
