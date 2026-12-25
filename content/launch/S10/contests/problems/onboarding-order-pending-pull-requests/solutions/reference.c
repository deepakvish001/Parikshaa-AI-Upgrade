#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the smallest possible sum of merge days. */
long long min_total_days(int n, const int* d, const int* g, int m, const int* need, const int* r) {
    int size = 1 << n;
    int* one = calloc(size, sizeof(int));
    int* two = calloc(size, sizeof(int));
    for (int t = 0; t < m; t++) {
        if (need[t] == 1) one[r[t]]++;
        else two[r[t]]++;
    }
    for (int bit = 0; bit < n; bit++)
        for (int s = 0; s < size; s++)
            if (s >> bit & 1) {
                one[s] += one[s ^ (1 << bit)];
                two[s] += two[s ^ (1 << bit)];
            }
    const long long FAR = 1LL << 62;
    long long* best = malloc(size * sizeof(long long));
    for (int s = 0; s < size; s++) best[s] = FAR;
    best[0] = 0;
    for (int done = 0; done + 1 < size; done++) {
        if (best[done] == FAR) continue;
        int outside = size - 1 - done;
        long long pending = one[outside] + two[outside];
        for (int i = 0; i < n; i++)
            if (done >> i & 1) pending += two[outside | (1 << i)] - two[outside];
        for (int i = 0; i < n; i++) {
            if (done >> i & 1 || (g[i] & done) != g[i]) continue;
            long long value = best[done] + d[i] * pending;
            int next = done | (1 << i);
            if (value < best[next]) best[next] = value;
        }
    }
    long long result = best[size - 1];
    free(one);
    free(two);
    free(best);
    return result;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int d[20], g[20];
    for (int i = 0; i < n; i++) scanf("%d", &d[i]);
    for (int i = 0; i < n; i++) scanf("%d", &g[i]);
    int* need = malloc(m * sizeof(int));
    int* r = malloc(m * sizeof(int));
    for (int t = 0; t < m; t++) scanf("%d %d", &need[t], &r[t]);
    printf("%lld\n", min_total_days(n, d, g, m, need, r));
    free(need);
    free(r);
    return 0;
}
