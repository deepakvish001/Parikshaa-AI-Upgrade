#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    unsigned long long x = *(const unsigned long long*)a, y = *(const unsigned long long*)b;
    return x < y ? -1 : x > y;
}

/* m[c] is the filter size of dye c (m[0] unused). Returns the number of clear stretches. */
long long clear_stretches(int k, const int* m, int n, const int* drops) {
    static unsigned long long weight[1001], states[100001];
    static int count[1001];
    unsigned long long seed = (unsigned long long)time(NULL) ^ 0x9E3779B97F4A7C15ULL, state = 0;
    for (int c = 0; c <= k; c++) {
        seed += 0x9E3779B97F4A7C15ULL;
        unsigned long long z = seed;
        z = (z ^ (z >> 30)) * 0xBF58476D1CE4E5B9ULL;
        z = (z ^ (z >> 27)) * 0x94D049BB133111EBULL;
        weight[c] = z ^ (z >> 31);
    }
    states[0] = 0;
    for (int i = 0; i < n; i++) {
        int c = drops[i];
        state += weight[c];
        if (++count[c] == m[c]) {
            count[c] = 0;
            state -= weight[c] * (unsigned long long)m[c];
        }
        states[i + 1] = state;
    }
    qsort(states, n + 1, sizeof states[0], by_value);
    long long total = 0, same = 0;
    for (int i = 1; i <= n; i++) {
        same = states[i] == states[i - 1] ? same + 1 : 0;
        total += same;
    }
    return total;
}

int main(void) {
    static int m[1001], drops[100000];
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 1; i <= k; i++) scanf("%d", &m[i]);
    for (int i = 0; i < n; i++) scanf("%d", &drops[i]);
    printf("%lld\n", clear_stretches(k, m, n, drops));
    return 0;
}
