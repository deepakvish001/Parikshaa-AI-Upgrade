#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* size[0..n-1] are the piece lengths. Returns the least welding cost. */
long long least_welding(int n, int m, const int* size) {
    long long* before = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < n; i++) before[i + 1] = before[i] + size[i];
    long long* block = (long long*)calloc((size_t)n * n, sizeof(long long));
    int* cut = (int*)calloc((size_t)n * n, sizeof(int));
    for (int i = 0; i < n; i++) cut[i * n + i] = i;
    for (int i = n - 2; i >= 0; i--) {
        for (int j = i + 1; j < n; j++) {
            int low = cut[i * n + j - 1];
            int high = cut[(i + 1) * n + j];
            if (high > j - 1) high = j - 1;
            long long best = 1LL << 62;
            int where = low;
            for (int k = low; k <= high; k++) {
                long long total = block[i * n + k] + block[(k + 1) * n + j];
                if (total < best) {
                    best = total;
                    where = k;
                }
            }
            block[i * n + j] = best + before[j + 1] - before[i];
            cut[i * n + j] = where;
        }
    }
    long long* old = (long long*)calloc(n + 1, sizeof(long long));
    long long* cur = (long long*)calloc(n + 1, sizeof(long long));
    int* last = (int*)calloc(n + 2, sizeof(int));
    int* now = (int*)calloc(n + 2, sizeof(int));
    for (int j = 1; j <= n; j++) old[j] = block[j - 1];
    for (int t = 2; t <= m; t++) {
        now[n + 1] = n - 1;
        for (int j = n; j >= t; j--) {
            int low = last[j] > t - 1 ? last[j] : t - 1;
            int high = now[j + 1] < j - 1 ? now[j + 1] : j - 1;
            long long best = 1LL << 62;
            int where = low;
            for (int i = low; i <= high; i++) {
                long long total = old[i] + block[i * n + j - 1];
                if (total < best) {
                    best = total;
                    where = i;
                }
            }
            cur[j] = best;
            now[j] = where;
        }
        long long* s1 = old;
        old = cur;
        cur = s1;
        int* s2 = last;
        last = now;
        now = s2;
    }
    long long answer = old[n];
    free(before);
    free(block);
    free(cut);
    free(old);
    free(cur);
    free(last);
    free(now);
    return answer;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* size = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &size[i]);
    printf("%lld\n", least_welding(n, m, size));
    free(size);
    return 0;
}
