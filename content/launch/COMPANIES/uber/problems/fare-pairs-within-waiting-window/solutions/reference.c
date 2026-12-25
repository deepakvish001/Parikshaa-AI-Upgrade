#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_minute(const void* a, const void* b) {
    const int* x = (const int*)a;
    const int* y = (const int*)b;
    return (x[0] > y[0]) - (x[0] < y[0]);
}

/* Returns the number of pairs that can share a bill. */
long long count_pairs(const int* t, const int* f, int n, int m, int w) {
    int (*rides)[2] = malloc((size_t)n * sizeof *rides);
    for (int i = 0; i < n; i++) {
        rides[i][0] = t[i];
        rides[i][1] = f[i];
    }
    qsort(rides, n, sizeof *rides, by_minute);
    int* seen = (int*)calloc(m, sizeof(int));
    int left = 0;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        while (rides[left][0] < rides[i][0] - w) {
            seen[rides[left][1] % m]--;
            left++;
        }
        total += seen[(m - rides[i][1] % m) % m];
        seen[rides[i][1] % m]++;
    }
    free(rides);
    free(seen);
    return total;
}

int main(void) {
    int n, m, w;
    if (scanf("%d %d %d", &n, &m, &w) != 3) return 0;
    int* t = (int*)malloc(n * sizeof(int));
    int* f = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &t[i]);
    for (int i = 0; i < n; i++) scanf("%d", &f[i]);
    printf("%lld\n", count_pairs(t, f, n, m, w));
    free(t);
    free(f);
    return 0;
}
