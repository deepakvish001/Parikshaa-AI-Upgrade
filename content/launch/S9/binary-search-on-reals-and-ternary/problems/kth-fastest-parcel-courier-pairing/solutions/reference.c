#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}

/* Returns the k-th smallest dist[i] / speed[j]. */
double kth_time(int* dist, int n, const int* speed, int m, long long k) {
    qsort(dist, n, sizeof(int), by_value);
    double low = 0, high = 0;
    for (int j = 0; j < m; j++)
        if ((double)dist[n - 1] / speed[j] > high) high = (double)dist[n - 1] / speed[j];
    for (int it = 0; it < 60; it++) {
        double mid = (low + high) / 2;
        long long pairs = 0;
        for (int j = 0; j < m; j++) {
            double reach = mid * speed[j];
            int a = 0, b = n;
            while (a < b) {
                int c = (a + b) / 2;
                if (dist[c] <= reach) a = c + 1;
                else b = c;
            }
            pairs += a;
        }
        if (pairs >= k) high = mid;
        else low = mid;
    }
    return high;
}

int main(void) {
    int n, m;
    long long k;
    if (scanf("%d %d %lld", &n, &m, &k) != 3) return 0;
    int* dist = (int*)malloc(n * sizeof(int));
    int* speed = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &dist[i]);
    for (int i = 0; i < m; i++) scanf("%d", &speed[i]);
    printf("%.9f\n", kth_time(dist, n, speed, m, k));
    free(dist);
    free(speed);
    return 0;
}
