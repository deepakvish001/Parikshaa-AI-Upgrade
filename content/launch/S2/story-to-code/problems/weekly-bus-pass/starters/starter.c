#include <stdio.h>

static int trips[100000];

/* Return the trips of week w (counted from 0): days 7w .. 7w + 6. The last week may be short. */
long long trips_in_week(const int *trips, int n, int w) {
    /* TODO: your code here */
    return 0;
}

/* Return the smallest total cost: for each week, the cheaper of tickets (c per trip) and the pass (p). */
long long cheapest_total(const int *trips, int n, long long c, long long p) {
    /* TODO: your code here */
    return 0;
}

/* Return how many weeks use a pass (only when the pass is strictly cheaper). */
int pass_weeks(const int *trips, int n, long long c, long long p) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n;
    long long c, p;
    if (scanf("%d %lld %lld", &n, &c, &p) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &trips[i]);
    printf("%lld %d\n", cheapest_total(trips, n, c, p), pass_weeks(trips, n, c, p));
    return 0;
}
