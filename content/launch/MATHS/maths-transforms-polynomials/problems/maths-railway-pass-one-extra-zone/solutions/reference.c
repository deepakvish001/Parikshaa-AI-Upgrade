#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the best value and the number of passes for every d from 0 to m. */
void best_passes(int m, const int* zones, const int* fare, int n, long long* best, int* ways) {
    int size = 1 << m;
    long long* none = (long long*)calloc(size, sizeof(long long));
    long long* one = (long long*)calloc(size, sizeof(long long));
    for (int i = 0; i < n; i++) none[zones[i]] += fare[i];
    for (int bit = 1; bit < size; bit *= 2)
        for (int s = 0; s < size; s++)
            if (!(s & bit)) {
                int t = s | bit;
                one[t] += one[s];
                one[s] += none[t];
                none[t] += none[s];
            }
    for (int d = 0; d <= m; d++) {
        best[d] = -1;
        ways[d] = 0;
    }
    for (int chosen = 0; chosen < size; chosen++) {
        int d = __builtin_popcount(chosen);
        long long value = none[chosen] + one[chosen];
        if (value > best[d]) {
            best[d] = value;
            ways[d] = 0;
        }
        if (value == best[d]) ways[d]++;
    }
    free(none);
    free(one);
}

int main(void) {
    int m, n;
    if (scanf("%d %d", &m, &n) != 2) return 0;
    int* zones = (int*)malloc(n * sizeof(int));
    int* fare = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &zones[i], &fare[i]);
    long long best[20];
    int ways[20];
    best_passes(m, zones, fare, n, best, ways);
    for (int d = 0; d <= m; d++) printf("%lld %d\n", best[d], ways[d]);
    free(zones);
    free(fare);
    return 0;
}
