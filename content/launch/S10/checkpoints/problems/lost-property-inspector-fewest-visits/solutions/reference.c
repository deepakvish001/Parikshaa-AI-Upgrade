#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Item i is there from day a[i] to day b[i]. Returns the fewest visit days and writes the number of sets. */
int plan_visits(int n, const int* a, const int* b, long long* count_of_sets) {
    const long long mod = 1000000007;
    int end = 0;
    for (int i = 0; i < n; i++)
        if (b[i] > end) end = b[i];
    end++;
    int* start = (int*)calloc(end + 1, sizeof(int));
    int* fewest = (int*)calloc(end + 1, sizeof(int));
    long long* total = (long long*)calloc(end + 2, sizeof(long long));
    for (int i = 0; i < n; i++)
        if (a[i] > start[b[i]]) start[b[i]] = a[i];
    total[1] = 1;
    int low = 0, stop = 0;
    long long ways = 0;
    for (int y = 1; y <= end; y++) {
        if (start[y - 1] > low) low = start[y - 1];
        int least = fewest[low];
        while (stop < y && fewest[stop] <= least) stop++;
        fewest[y] = least + 1;
        ways = (total[stop] - total[low] + mod) % mod;
        total[y + 1] = (total[y] + ways) % mod;
    }
    int visits = fewest[end] - 1;
    *count_of_sets = ways;
    free(start);
    free(fewest);
    free(total);
    return visits;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)calloc(n, sizeof(int));
    int* b = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &a[i], &b[i]);
    long long ways;
    int visits = plan_visits(n, a, b, &ways);
    printf("%d %lld\n", visits, ways);
    free(a);
    free(b);
    return 0;
}
