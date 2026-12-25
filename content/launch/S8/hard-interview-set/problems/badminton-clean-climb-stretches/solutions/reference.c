#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int upper(const int* a, int size, int x) {
    int lo = 0, hi = size;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] <= x) lo = mid + 1; else hi = mid;
    }
    return lo;
}

long long count_climbs(const int* r, int n, int L) {
    int* low = (int*)malloc(n * sizeof(int));
    int* high = (int*)malloc(n * sizeof(int));
    int lows = 0, highs = 0;
    long long total = 0;
    for (int j = 0; j < n; j++) {
        while (highs > 0 && r[high[highs - 1]] < r[j]) highs--;
        int wall = highs == 0 ? -1 : high[highs - 1];
        while (lows > 0 && r[low[lows - 1]] >= r[j]) lows--;
        int found = upper(low, lows, j - L + 1) - upper(low, lows, wall);
        if (found > 0) total += found;
        low[lows++] = j;
        high[highs++] = j;
    }
    free(low);
    free(high);
    return total;
}

int main(void) {
    int n, L;
    if (scanf("%d %d", &n, &L) != 2) return 0;
    int* r = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &r[i]);
    printf("%lld\n", count_climbs(r, n, L));
    free(r);
    return 0;
}
