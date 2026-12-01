#include <stdio.h>
#include <stdlib.h>

/* Merges the two sorted lists and fills in the trains that waited and the total wait. */
void platform_waits(const long long* main_times, int n, const long long* branch_times, int m,
                    long long a, long long b, long long* waited, long long* total) {
    int i = 0, j = 0;
    long long free_at = 0;
    *waited = 0;
    *total = 0; /* can reach about 5 * 10^13: long long */
    while (i < n || j < m) {
        long long arrive, dur;
        /* On a tie the main-line train goes first. */
        if (j == m || (i < n && main_times[i] <= branch_times[j])) {
            arrive = main_times[i++];
            dur = a;
        } else {
            arrive = branch_times[j++];
            dur = b;
        }
        long long start = arrive > free_at ? arrive : free_at;
        long long wait = start - arrive;
        if (wait > 0) {
            (*waited)++;
            *total += wait;
        }
        free_at = start + dur;
    }
}

int main(void) {
    int n, m;
    long long a, b;
    if (scanf("%d %d %lld %lld", &n, &m, &a, &b) != 4) return 0;
    long long* main_times = malloc(sizeof(long long) * (n + 1));
    long long* branch_times = malloc(sizeof(long long) * (m + 1));
    for (int i = 0; i < n; i++) scanf("%lld", &main_times[i]);
    for (int j = 0; j < m; j++) scanf("%lld", &branch_times[j]);
    long long waited, total;
    platform_waits(main_times, n, branch_times, m, a, b, &waited, &total);
    printf("%lld %lld\n", waited, total);
    free(main_times);
    free(branch_times);
    return 0;
}
