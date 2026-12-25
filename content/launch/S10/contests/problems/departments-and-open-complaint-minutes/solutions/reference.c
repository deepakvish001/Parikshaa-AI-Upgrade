#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* d[i]: minutes of department i + 1. complaints: bit masks. Return the smallest total. */
long long min_open_minutes(int k, const int* d, int m, const int* complaints) {
    int size = 1 << k;
    int* inside = (int*)calloc(size, sizeof(int));
    long long* best = (long long*)malloc(size * sizeof(long long));
    for (int i = 0; i < m; i++) inside[complaints[i]]++;
    for (int bit = 0; bit < k; bit++)
        for (int s = 0; s < size; s++)
            if (s >> bit & 1) inside[s] += inside[s ^ (1 << bit)];
    int full = size - 1;
    for (int s = 0; s < size; s++) best[s] = 1LL << 62;
    best[0] = 0;
    for (int done = 0; done < full; done++) {
        long long value = best[done];
        int closed = m - inside[done];
        int rest = full ^ done;
        for (int left = rest; left; left &= left - 1) {
            int x = __builtin_ctz(left), bit = 1 << x;
            long long total = value + (long long)d[x] * (closed - inside[rest ^ bit]);
            if (total < best[done | bit]) best[done | bit] = total;
        }
    }
    long long answer = best[full];
    free(inside);
    free(best);
    return answer;
}

static int minutes[20], needs[20005];

int main(void) {
    int k, m;
    if (scanf("%d %d", &k, &m) != 2) return 0;
    for (int i = 0; i < k; i++) if (scanf("%d", &minutes[i]) != 1) return 0;
    for (int i = 0; i < m; i++) {
        int c, x;
        if (scanf("%d", &c) != 1) return 0;
        while (c--) {
            if (scanf("%d", &x) != 1) return 0;
            needs[i] |= 1 << (x - 1);
        }
    }
    printf("%lld\n", min_open_minutes(k, minutes, m, needs));
    return 0;
}
