#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* times is sorted. Writes the minutes with the light on and the number of stretches. */
void surge_report(const long long* times, int n, long long w, int k, long long* total, long long* stretches) {
    long long last = -1;
    *total = 0;
    *stretches = 0;
    for (int i = k - 1; i < n; i++) {
        long long start = times[i], stop = times[i - k + 1] + w;
        if (start >= stop) continue;
        if (start > last) {
            (*stretches)++;
            *total += stop - start;
        } else {
            *total += stop - last;
        }
        last = stop;
    }
}

int main(void) {
    int n, k;
    long long w;
    if (scanf("%d %lld %d", &n, &w, &k) != 3) return 0;
    long long* times = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &times[i]);
    long long total, stretches;
    surge_report(times, n, w, k, &total, &stretches);
    printf("%lld %lld\n", total, stretches);
    free(times);
    return 0;
}
