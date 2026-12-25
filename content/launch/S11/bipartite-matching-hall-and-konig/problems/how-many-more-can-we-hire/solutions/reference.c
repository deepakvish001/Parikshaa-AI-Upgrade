#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* stock[j] costumes of kind j; group i has counts[i] actors with masks[i]. Fill out[0..q-1]. */
void more_hires(int m, const long long* stock, int n, const int* counts, const int* masks, int q, const int* asks, long long* out) {
    int size = 1 << m;
    long long* have = (long long*)calloc(size, sizeof(long long));
    long long* need = (long long*)calloc(size, sizeof(long long));
    for (int t = 1; t < size; t++) have[t] = have[t & (t - 1)] + stock[__builtin_ctz(t)];
    for (int i = 0; i < n; i++) need[masks[i]] += counts[i];
    for (int j = 0; j < m; j++)
        for (int t = 0; t < size; t++)
            if (t >> j & 1) need[t] += need[t ^ (1 << j)];
    int ok = 1;
    for (int t = 0; t < size; t++) {
        have[t] -= need[t];
        if (have[t] < 0) ok = 0;
    }
    for (int j = 0; j < m; j++)
        for (int t = 0; t < size; t++)
            if (!(t >> j & 1) && have[t | (1 << j)] < have[t]) have[t] = have[t | (1 << j)];
    for (int i = 0; i < q; i++) out[i] = ok ? have[asks[i]] : -1;
    free(have);
    free(need);
}

int main(void) {
    int m, n, q;
    if (scanf("%d %d %d", &m, &n, &q) != 3) return 0;
    long long stock[20];
    for (int i = 0; i < m; i++) scanf("%lld", &stock[i]);
    static int counts[50005], masks[50005], asks[50005];
    static long long out[50005];
    for (int i = 0; i < n; i++) scanf("%d %d", &counts[i], &masks[i]);
    for (int i = 0; i < q; i++) scanf("%d", &asks[i]);
    more_hires(m, stock, n, counts, masks, q, asks, out);
    for (int i = 0; i < q; i++) printf("%lld ", out[i]);
    printf("\n");
    return 0;
}
