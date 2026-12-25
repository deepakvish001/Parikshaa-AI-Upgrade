#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Block j closes the apron from s[j] to e[j]. */
long long earliest_finish(int n, const int* t, int m, const int* s, const int* e) {
    int gaps = m + 1;
    long long* starts = (long long*)calloc(gaps, sizeof(long long));
    long long* ends = (long long*)calloc(gaps, sizeof(long long));
    for (int g = 0; g < m; g++) {
        ends[g] = s[g];
        starts[g + 1] = e[g];
    }
    ends[m] = 1000000000000000000LL;
    int* jump = (int*)malloc(n * (gaps + 1) * sizeof(int));
    for (int i = 0; i < n; i++) {
        int* row = jump + i * (gaps + 1);
        row[gaps] = gaps - 1;
        for (int g = gaps - 1; g >= 0; g--) row[g] = ends[g] - starts[g] >= t[i] ? g : row[g + 1];
    }
    long long* best = (long long*)malloc(sizeof(long long) << n);
    for (int mask = 0; mask < (1 << n); mask++) best[mask] = 4000000000000000000LL;
    best[0] = 0;
    for (int mask = 0; mask + 1 < (1 << n); mask++) {
        long long now = best[mask];
        int low = 0, high = gaps - 1;
        while (low < high) {
            int mid = (low + high) / 2;
            if (ends[mid] > now) high = mid;
            else low = mid + 1;
        }
        long long start = now > starts[low] ? now : starts[low], end = ends[low];
        for (int i = 0; i < n; i++) {
            if (mask >> i & 1) continue;
            long long done = start + t[i];
            if (done > end) done = starts[jump[i * (gaps + 1) + low + 1]] + t[i];
            if (done < best[mask | 1 << i]) best[mask | 1 << i] = done;
        }
    }
    long long answer = best[(1 << n) - 1];
    free(starts);
    free(ends);
    free(jump);
    free(best);
    return answer;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int t[16];
    for (int i = 0; i < n; i++) scanf("%d", &t[i]);
    int* s = (int*)malloc((m + 1) * sizeof(int));
    int* e = (int*)malloc((m + 1) * sizeof(int));
    for (int j = 0; j < m; j++) scanf("%d %d", &s[j], &e[j]);
    printf("%lld\n", earliest_finish(n, t, m, s, e));
    return 0;
}
