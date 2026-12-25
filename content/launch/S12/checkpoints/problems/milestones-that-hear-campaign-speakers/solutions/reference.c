#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_low(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return x < y ? -1 : x > y ? 1 : 0;
}

/* Speaker i is (x[i], y[i], r[i]). Return the number of milestones 0..length that hear one. */
long long heard_posts(long long length, int n, const long long* x, const long long* y, const long long* r) {
    static long long spans[20005][2];
    int m = 0;
    for (int i = 0; i < n; i++) {
        long long room = r[i] * r[i] - y[i] * y[i];
        if (room < 0) continue;
        long long half = (long long)sqrt((double)room);
        while (half * half > room) half--;
        while ((half + 1) * (half + 1) <= room) half++;
        long long low = x[i] - half > 0 ? x[i] - half : 0;
        long long high = x[i] + half < length ? x[i] + half : length;
        if (low <= high) {
            spans[m][0] = low;
            spans[m][1] = high;
            m++;
        }
    }
    qsort(spans, m, sizeof(spans[0]), by_low);
    long long total = 0, done = -1;
    for (int i = 0; i < m; i++) {
        if (spans[i][1] > done) {
            long long from = spans[i][0] - 1 > done ? spans[i][0] - 1 : done;
            total += spans[i][1] - from;
            done = spans[i][1];
        }
    }
    return total;
}

int main(void) {
    static long long x[20005], y[20005], r[20005];
    int n;
    long long length;
    if (scanf("%d %lld", &n, &length) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld %lld %lld", &x[i], &y[i], &r[i]);
    printf("%lld\n", heard_posts(length, n, x, y, r));
    return 0;
}
