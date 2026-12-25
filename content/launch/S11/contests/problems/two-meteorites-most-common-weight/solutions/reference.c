#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a holds the n weights. Returns the total and writes the number of pairs. */
int common_weight(int n, const int* a, long long* pairs_count) {
    int S = 400000;
    int* freq = (int*)calloc(S + 1, sizeof(int));
    int* kinds = (int*)malloc(2000 * sizeof(int));
    long long* ways = (long long*)calloc(2 * S + 1, sizeof(long long));
    int d = 0, best = 0;
    for (int i = 0; i < n; i++) freq[a[i]]++;
    for (int v = 1; v <= S; v++)
        if (freq[v]) kinds[d++] = v;
    for (int i = 0; i < d; i++) {
        for (int j = i; j < d; j++) {
            long long cx = freq[kinds[i]], cy = freq[kinds[j]];
            ways[kinds[i] + kinds[j]] += i == j ? cx * (cx - 1) / 2 : cx * cy;
        }
    }
    for (int s = 1; s <= 2 * S; s++)
        if (ways[s] > ways[best]) best = s;
    *pairs_count = ways[best];
    free(freq);
    free(kinds);
    free(ways);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    long long p;
    int total = common_weight(n, a, &p);
    printf("%d %lld\n", total, p);
    free(a);
    return 0;
}
