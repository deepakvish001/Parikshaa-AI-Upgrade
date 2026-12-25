#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define TOP 100001
static int mu[TOP], cnt[TOP], sz[TOP], dv[TOP][64];
long long count_echo_pairs(const int* codes, int n) {
    mu[1] = 1;
    for (int d = 1; d < TOP; d++) {
        for (int x = 2 * d; x < TOP; x += d) mu[x] -= mu[d];
        if (mu[d])
            for (int x = d; x < TOP; x += d) dv[x][sz[x]++] = d;
    }
    long long total = 0;
    int* group = (int*)malloc(n * sizeof(int));
    int* value = (int*)malloc((n + 1) * sizeof(int));
    for (int g = 1; g <= n; g++) {
        int limit = n / g;
        int members = 0;
        for (int k = 1; k <= limit; k++) {
            value[k] = 0;
            if (codes[k * g - 1] % g == 0) value[k] = codes[k * g - 1] / g, members++;
        }
        if (members < 2) continue;
        for (int d = 1; d <= limit; d++) {
            if (!mu[d]) continue;
            int len = 0;
            for (int k = d; k <= limit; k += d)
                if (value[k]) group[len++] = value[k];
            if (len < 2) continue;
            long long pairs = 0;
            for (int i = 0; i < len; i++)
                for (int j = 0; j < sz[group[i]]; j++) {
                    int e = dv[group[i]][j];
                    pairs += (long long)mu[e] * cnt[e];
                    cnt[e]++;
                }
            total += mu[d] * pairs;
            for (int i = 0; i < len; i++)
                for (int j = 0; j < sz[group[i]]; j++) cnt[dv[group[i]][j]] = 0;
        }
    }
    free(group);
    free(value);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* codes = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &codes[i]);
    printf("%lld\n", count_echo_pairs(codes, n));
    free(codes);
    return 0;
}
