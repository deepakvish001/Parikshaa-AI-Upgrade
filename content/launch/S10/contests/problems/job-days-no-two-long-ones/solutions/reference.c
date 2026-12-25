#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* h[i] is the hours of job i + 1. Returns the number of plans modulo 10^9 + 7. */
int count_plans(int H, int R, const int* h, int n) {
    const long long M = 1000000007;
    long long* before = calloc(n + 1, sizeof(long long));
    long long* every = calloc(n + 2, sizeof(long long));
    long long* calm = calloc(n + 2, sizeof(long long));
    for (int i = 0; i < n; i++) before[i + 1] = before[i] + h[i];
    every[1] = 1;
    calm[1] = 1;
    int low = 0, mid = 0;
    long long normal = 1, lng = 0;
    for (int i = 1; i <= n; i++) {
        while (before[i] - before[low] > R) low++;
        while (before[i] - before[mid] > H) mid++;
        normal = (every[i] - every[mid] + M) % M;
        lng = (calm[mid] - calm[low] + M) % M;
        every[i + 1] = (every[i] + normal + lng) % M;
        calm[i + 1] = (calm[i] + normal) % M;
    }
    free(before);
    free(every);
    free(calm);
    return (normal + lng) % M;
}

int main(void) {
    int n, H, R;
    if (scanf("%d %d %d", &n, &H, &R) != 3) return 0;
    int* h = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    printf("%d\n", count_plans(H, R, h, n));
    free(h);
    return 0;
}
