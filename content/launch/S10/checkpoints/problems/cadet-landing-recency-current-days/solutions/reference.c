#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_day(const void* a, const void* b) { int x = *(const int*)a, y = *(const int*)b; return (x > y) - (x < y); }
/* days: the landing days in any order. Returns the number of current days. */
long long current_days(int n, int k, int w, int* days) {
    qsort(days, n, sizeof(int), by_day);
    long long total = 0, counted = 0;
    for (int i = 0; i + k <= n; i++) {
        long long start = days[i + k - 1] > counted + 1 ? days[i + k - 1] : counted + 1;
        long long end = (long long)days[i] + w - 1;
        if (start <= end) {
            total += end - start + 1;
            counted = end;
        }
    }
    return total;
}

int main(void) {
    int n, k, w;
    if (scanf("%d %d %d", &n, &k, &w) != 3) return 0;
    int* days = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &days[i]);
    printf("%lld\n", current_days(n, k, w, days));
    free(days);
    return 0;
}
