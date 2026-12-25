#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Contract j pays p[j] a day and needs the kinds in the bits of need[j]. */
long long min_loss(int n, const int* t, int m, const int* p, const int* need) {
    int full = 1 << n;
    long long* ready = (long long*)calloc(full, sizeof(long long));
    long long* best = (long long*)malloc(full * sizeof(long long));
    for (int j = 0; j < m; j++) ready[need[j]] += p[j];
    for (int i = 0; i < n; i++)
        for (int mask = 0; mask < full; mask++)
            if (mask >> i & 1) ready[mask] += ready[mask ^ (1 << i)];
    for (int mask = 0; mask < full; mask++) best[mask] = 4000000000000000000LL;
    best[0] = 0;
    for (int mask = 0; mask + 1 < full; mask++) {
        long long here = best[mask];
        long long rate = ready[full - 1] - ready[mask];
        for (int i = 0; i < n; i++)
            if (!(mask >> i & 1) && here + t[i] * rate < best[mask | 1 << i]) best[mask | 1 << i] = here + t[i] * rate;
    }
    long long answer = best[full - 1];
    free(ready);
    free(best);
    return answer;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int t[17];
    for (int i = 0; i < n; i++) scanf("%d", &t[i]);
    int* p = (int*)malloc(m * sizeof(int));
    int* need = (int*)calloc(m, sizeof(int));
    for (int j = 0; j < m; j++) {
        char text[32];
        scanf("%d %31s", &p[j], text);
        for (int i = 0; i < n; i++)
            if (text[i] == '1') need[j] |= 1 << i;
    }
    printf("%lld\n", min_loss(n, t, m, p, need));
    free(p);
    free(need);
    return 0;
}
