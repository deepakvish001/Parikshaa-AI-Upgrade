#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_end(const void* a, const void* b) {
    int x = ((const int*)a)[1], y = ((const int*)b)[1];
    return (x > y) - (x < y);
}

long long best_fees(int n, int (*shows)[3], int g) {
    qsort(shows, n, sizeof(shows[0]), by_end);
    long long* best = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < n; i++) {
        int limit = shows[i][0] - g, lo = 0, hi = i;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (shows[mid][1] <= limit) lo = mid + 1;
            else hi = mid;
        }
        long long taken = best[lo] + shows[i][2];
        best[i + 1] = taken > best[i] ? taken : best[i];
    }
    long long answer = best[n];
    free(best);
    return answer;
}

int main(void) {
    int n, g;
    if (scanf("%d %d", &n, &g) != 2) return 0;
    static int shows[30000][3];
    for (int i = 0; i < n; i++) scanf("%d %d %d", &shows[i][0], &shows[i][1], &shows[i][2]);
    printf("%lld\n", best_fees(n, shows, g));
    return 0;
}
