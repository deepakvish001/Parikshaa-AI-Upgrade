#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the largest length L, or 0. */
double longest_strip(const int* rolls, int n, long long k, int w) {
    double low = 0, high = 0;
    for (int i = 0; i < n; i++)
        if (rolls[i] > high) high = rolls[i];
    for (int it = 0; it < 100; it++) {
        double mid = (low + high) / 2;
        long long strips = 0;
        for (int i = 0; i < n && strips < k; i++) strips += (long long)((rolls[i] + (double)w) / (mid + w));
        if (strips >= k) low = mid;
        else high = mid;
    }
    return low;
}

int main(void) {
    int n, w;
    long long k;
    if (scanf("%d %lld %d", &n, &k, &w) != 3) return 0;
    int* rolls = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &rolls[i]);
    printf("%.9f\n", longest_strip(rolls, n, k, w));
    free(rolls);
    return 0;
}
