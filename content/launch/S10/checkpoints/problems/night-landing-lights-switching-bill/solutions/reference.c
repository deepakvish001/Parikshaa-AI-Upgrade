#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}
/* times[i] is "HH:MM". Returns the smallest bill. */
long long cheapest_night(int n, char times[][6], int d, int w) {
    int* starts = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        int hour = (times[i][0] - '0') * 10 + times[i][1] - '0';
        int minute = (times[i][3] - '0') * 10 + times[i][4] - '0';
        starts[i] = (hour + 6) % 24 * 60 + minute;
    }
    qsort(starts, n, sizeof(int), by_value);
    long long bill = (long long)w + d;
    for (int i = 1; i < n; i++) {
        int step = starts[i] - starts[i - 1];
        int used = step < d ? step : d;
        int dark = step > d ? step - d : 0;
        bill += used + (dark < w ? dark : w);
    }
    free(starts);
    return bill;
}

int main(void) {
    int n, d, w;
    static char times[100005][6];
    if (scanf("%d %d %d", &n, &d, &w) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%5s", times[i]);
    printf("%lld\n", cheapest_night(n, times, d, w));
    return 0;
}
