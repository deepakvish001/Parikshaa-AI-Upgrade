#include <stdio.h>

static int trips[100000];

/* Week w (counted from 0) is days 7w .. 7w + 6. The last week may be short. */
long long trips_in_week(const int *trips, int n, int w) {
    int start = 7 * w;
    int end = start + 7;
    if (end > n) end = n;
    long long s = 0;
    for (int i = start; i < end; i++) s += trips[i];
    return s;
}

long long cheapest_total(const int *trips, int n, long long c, long long p) {
    int weeks = (n + 6) / 7;
    long long total = 0;
    for (int w = 0; w < weeks; w++) {
        long long ticket = c * trips_in_week(trips, n, w);
        total += ticket <= p ? ticket : p;
    }
    return total;
}

/* A week uses a pass only when the pass is strictly cheaper than the tickets. */
int pass_weeks(const int *trips, int n, long long c, long long p) {
    int weeks = (n + 6) / 7;
    int count = 0;
    for (int w = 0; w < weeks; w++)
        if (p < c * trips_in_week(trips, n, w)) count++;
    return count;
}

int main(void) {
    int n;
    long long c, p;
    if (scanf("%d %lld %lld", &n, &c, &p) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &trips[i]);
    printf("%lld %d\n", cheapest_total(trips, n, c, p), pass_weeks(trips, n, c, p));
    return 0;
}
