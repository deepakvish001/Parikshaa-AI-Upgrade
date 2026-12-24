#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int cmp(const void* a, const void* b) {
    return ((const int*)a)[0] - ((const int*)b)[0];
}

long long best_pay(int n, int k, int g, int ads[][3]) {
    /* each ad is {l, r, p} */
    static int sorted[20000][3], before[20000];
    static long long row[20001], now[20001];
    for (int i = 0; i < n; i++) {
        sorted[i][0] = ads[i][1];
        sorted[i][1] = ads[i][0];
        sorted[i][2] = ads[i][2];
    }
    qsort(sorted, n, sizeof sorted[0], cmp);
    for (int i = 0; i < n; i++) {
        int lo = 0, hi = n;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (sorted[mid][0] <= sorted[i][1] - g) lo = mid + 1;
            else hi = mid;
        }
        before[i] = lo;
    }
    int rounds = k < n ? k : n;
    for (int used = 0; used < rounds; used++) {
        for (int i = 0; i < n; i++) {
            long long take = row[before[i]] + sorted[i][2];
            now[i + 1] = take > now[i] ? take : now[i];
        }
        memcpy(row, now, sizeof row);
    }
    return row[n];
}

int main(void) {
    static int ads[20000][3];
    int n, k, g;
    if (scanf("%d %d %d", &n, &k, &g) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d %d", &ads[i][0], &ads[i][1], &ads[i][2]);
    printf("%lld\n", best_pay(n, k, g, ads));
    return 0;
}
