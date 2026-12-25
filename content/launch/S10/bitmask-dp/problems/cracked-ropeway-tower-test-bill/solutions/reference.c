#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Test j costs price[j]; bit t - 1 of listed[j] is set when tower t is on its list. */
long long cheapest_search(int n, int m, const long long* w, const long long* price, const int* listed) {
    int size = 1 << n;
    const long long huge = 1000000000000000000LL;
    long long* weight = (long long*)calloc(size, sizeof(long long));
    long long* best = (long long*)malloc(size * sizeof(long long));
    for (int mask = 1; mask < size; mask++) {
        weight[mask] = weight[mask & (mask - 1)] + w[__builtin_ctz(mask)];
        if ((mask & (mask - 1)) == 0) {
            best[mask] = 0;
            continue;
        }
        long long value = huge;
        for (int j = 0; j < m; j++) {
            int yes = mask & listed[j];
            if (yes == 0 || yes == mask) continue;
            long long total = price[j] * weight[mask] + best[yes] + best[mask ^ yes];
            if (total < value) value = total;
        }
        best[mask] = value;
    }
    long long answer = best[size - 1] < huge ? best[size - 1] : -1;
    free(weight);
    free(best);
    return answer;
}

int main(void) {
    int n, m, listed[40];
    long long w[16], price[40];
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &w[i]);
    for (int j = 0; j < m; j++) {
        int s, t;
        scanf("%lld %d", &price[j], &s);
        listed[j] = 0;
        for (int i = 0; i < s; i++) {
            scanf("%d", &t);
            listed[j] |= 1 << (t - 1);
        }
    }
    printf("%lld\n", cheapest_search(n, m, w, price, listed));
    return 0;
}
