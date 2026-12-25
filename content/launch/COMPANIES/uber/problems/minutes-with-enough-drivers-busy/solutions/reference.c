#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_first_two(const void* a, const void* b) {
    const int* x = (const int*)a;
    const int* y = (const int*)b;
    if (x[0] != y[0]) return x[0] < y[0] ? -1 : 1;
    if (x[1] != y[1]) return x[1] < y[1] ? -1 : 1;
    return 0;
}
/* Ride i is driver[i] during [start[i], end[i]). Write the total and the longest stretch. */
void busy_minutes(int n, int k, const int* driver, const int* start, const int* end, long long* total, long long* longest) {
    int (*rides)[3] = malloc(n * sizeof *rides);
    for (int i = 0; i < n; i++) {
        rides[i][0] = driver[i];
        rides[i][1] = start[i];
        rides[i][2] = end[i];
    }
    qsort(rides, n, sizeof *rides, by_first_two);
    int (*events)[2] = malloc(2 * n * sizeof *events);
    int m = 0, i = 0;
    while (i < n) {
        int d = rides[i][0], left = rides[i][1], right = rides[i][2];
        i++;
        while (i < n && rides[i][0] == d && rides[i][1] <= right) {
            if (rides[i][2] > right) right = rides[i][2];
            i++;
        }
        events[m][0] = left;
        events[m++][1] = 1;
        events[m][0] = right;
        events[m++][1] = -1;
    }
    qsort(events, m, sizeof *events, by_first_two);
    long long sum = 0, best = 0, run = 0;
    int count = 0, last = 0;
    for (int e = 0; e < m; e++) {
        int time = events[e][0];
        if (time > last) {
            if (count >= k) {
                sum += time - last;
                run += time - last;
                if (run > best) best = run;
            } else {
                run = 0;
            }
            last = time;
        }
        count += events[e][1];
    }
    *total = sum;
    *longest = best;
    free(rides);
    free(events);
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* driver = (int*)malloc(n * sizeof(int));
    int* start = (int*)malloc(n * sizeof(int));
    int* end = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &driver[i], &start[i], &end[i]);
    long long total, longest;
    busy_minutes(n, k, driver, start, end, &total, &longest);
    printf("%lld %lld\n", total, longest);
    return 0;
}
