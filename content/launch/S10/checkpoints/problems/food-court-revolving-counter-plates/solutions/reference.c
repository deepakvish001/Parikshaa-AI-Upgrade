#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Plate i passes your seat at d[i], d[i] + L, ... and takes e[i] seconds. Return the finish second. */
long long last_bite(int n, long long L, const long long* d, const long long* e) {
    long long* done = (long long*)calloc((size_t)1 << n, sizeof(long long));
    for (int mask = 1; mask < (1 << n); mask++) done[mask] = -1;
    for (int mask = 0; mask < (1 << n); mask++) {
        long long now = done[mask];
        for (int i = 0; i < n; i++) {
            if (mask >> i & 1) continue;
            long long end = now + (d[i] - now % L + L) % L + e[i];
            int bigger = mask | 1 << i;
            if (done[bigger] < 0 || end < done[bigger]) done[bigger] = end;
        }
    }
    long long answer = done[(1 << n) - 1];
    free(done);
    return answer;
}

int main(void) {
    int n;
    long long L;
    if (scanf("%d %lld", &n, &L) != 2) return 0;
    long long d[16], e[16];
    for (int i = 0; i < n; i++) scanf("%lld %lld", &d[i], &e[i]);
    printf("%lld\n", last_bite(n, L, d, e));
    return 0;
}
