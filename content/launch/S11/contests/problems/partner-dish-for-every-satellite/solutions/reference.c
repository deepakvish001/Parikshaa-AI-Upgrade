#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* w[0..m-1], a[0..n-1]. Write the score and the count of satellite i into score[i] and count[i]. */
void partners(int n, int m, const long long* w, const int* a, long long* score, int* count) {
    int size = 1 << m;
    long long* best = (long long*)malloc(size * sizeof(long long));
    int* ways = (int*)calloc(size, sizeof(int));
    for (int s = 0; s < size; s++) best[s] = -1000000000000000000LL;
    for (int i = 0; i < n; i++) {
        best[a[i]] = 0;
        ways[a[i]]++;
    }
    for (int b = 0; b < m; b++) {
        int bit = 1 << b;
        for (int start = 0; start < size; start += 2 * bit) {
            for (int lo = start; lo < start + bit; lo++) {
                int hi = lo + bit;
                long long v0 = best[lo], v1 = best[hi];
                int c0 = ways[lo], c1 = ways[hi];
                if (v0 < v1) {
                    best[lo] = v1;
                    ways[lo] = c1;
                } else if (v0 == v1) {
                    ways[lo] = c0 + c1;
                }
                long long gain = v1 + w[b];
                best[hi] = gain > v0 ? gain : v0;
                ways[hi] = (gain >= v0 ? c1 : 0) + (v0 >= gain ? c0 : 0);
            }
        }
    }
    for (int i = 0; i < n; i++) {
        int want = size - 1 - a[i];
        long long own = 0;
        for (int b = 0; b < m; b++)
            if (a[i] >> b & 1) own += w[b];
        score[i] = own + best[want];
        count[i] = ways[want] - (best[want] == 0 ? 1 : 0);
    }
    free(best);
    free(ways);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    long long w[20];
    for (int i = 0; i < m; i++) scanf("%lld", &w[i]);
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    long long* score = (long long*)malloc(n * sizeof(long long));
    int* count = (int*)malloc(n * sizeof(int));
    partners(n, m, w, a, score, count);
    for (int i = 0; i < n; i++) printf("%lld %d\n", score[i], count[i]);
    return 0;
}
