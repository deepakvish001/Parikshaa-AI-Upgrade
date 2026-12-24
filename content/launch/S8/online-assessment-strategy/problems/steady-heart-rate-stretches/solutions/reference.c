#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns how many stretches of at least m readings have max - min <= d. */
long long calm_stretches(int n, const int* a, int d, int m) {
    int* high = (int*)malloc(n * sizeof(int));
    int* low = (int*)malloc(n * sizeof(int));
    int hf = 0, hb = 0, lf = 0, lb = 0, left = 0;
    long long total = 0;
    for (int right = 0; right < n; right++) {
        int x = a[right];
        while (hb > hf && a[high[hb - 1]] <= x) hb--;
        high[hb++] = right;
        while (lb > lf && a[low[lb - 1]] >= x) lb--;
        low[lb++] = right;
        while (a[high[hf]] - a[low[lf]] > d) {
            left++;
            if (high[hf] < left) hf++;
            if (low[lf] < left) lf++;
        }
        if (right - left + 2 - m > 0) total += right - left + 2 - m;
    }
    free(high);
    free(low);
    return total;
}

int main(void) {
    int n, d, m;
    if (scanf("%d %d %d", &n, &d, &m) != 3) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", calm_stretches(n, a, d, m));
    free(a);
    return 0;
}
