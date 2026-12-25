#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_wing(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}
/* w[i] is the wing of the student at place i. Returns the number of plans modulo 1000000007. */
long long seating_plans(int n, const int* w) {
    const long long mod = 1000000007;
    int* wings = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) wings[i] = w[i];
    qsort(wings, n, sizeof(int), by_wing);
    int* seen = (int*)calloc(n, sizeof(int));
    long long* before = (long long*)calloc(n + 2, sizeof(long long));
    before[1] = 1;
    int left = 0;
    long long plans = 1;
    for (int i = 1; i <= n; i++) {
        int wing = w[i - 1];
        int* at = (int*)bsearch(&wing, wings, n, sizeof(int), by_wing);
        int id = (int)(at - wings);
        if (seen[id] > left) left = seen[id];
        seen[id] = i;
        plans = i - 2 >= left ? (before[i - 1] - before[left] + mod) % mod : 0;
        before[i + 1] = (before[i] + plans) % mod;
    }
    free(wings);
    free(seen);
    free(before);
    return plans;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* w = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    printf("%lld\n", seating_plans(n, w));
    free(w);
    return 0;
}
