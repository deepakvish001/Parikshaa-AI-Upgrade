#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* pair i joins accounts u[i] and v[i]. Returns the number of ways to direct all m pairs. */
long long count_ways(int n, int s, int t, int m, const int* u, const int* v) {
    int near[16] = {0};
    for (int i = 0; i < m; i++) {
        near[u[i] - 1] |= 1 << (v[i] - 1);
        near[v[i] - 1] |= 1 << (u[i] - 1);
    }
    int size = 1 << n;
    int* reach = (int*)calloc(size, sizeof(int));
    int* sign = (int*)calloc(size, sizeof(int));
    long long* ways = (long long*)calloc(size, sizeof(long long));
    sign[0] = -1;
    for (int mask = 1; mask < size; mask++) {
        int x = __builtin_ctz(mask), rest = mask & (mask - 1);
        reach[mask] = reach[rest] | near[x];
        if (sign[rest] && !(near[x] & rest)) sign[mask] = -sign[rest];
    }
    int start = 1 << (s - 1), end = 1 << (t - 1), full = size - 1;
    ways[start] = 1;
    for (int group = 1; group < size; group++) {
        if (!(group & start) || group == start) continue;
        int spare = group ^ start;
        long long total = 0;
        for (int sinks = spare; sinks; sinks = (sinks - 1) & spare)
            if (sign[sinks] && !(sinks & ~reach[group ^ sinks])) total += sign[sinks] * ways[group ^ sinks];
        ways[group] = total;
    }
    long long answer = 0;
    int others = full ^ start ^ end;
    for (int extra = others;; extra = (extra - 1) & others) {
        int sinks = extra | end, rest = full ^ sinks;
        if (sign[sinks] && !(sinks & ~reach[rest])) answer += sign[sinks] * ways[rest];
        if (extra == 0) break;
    }
    free(reach);
    free(sign);
    free(ways);
    return answer;
}

int main(void) {
    int n, m, s, t, u[120], v[120];
    if (scanf("%d %d %d %d", &n, &m, &s, &t) != 4) return 0;
    for (int i = 0; i < m; i++)
        if (scanf("%d %d", &u[i], &v[i]) != 2) return 0;
    printf("%lld\n", count_ways(n, s, t, m, u, v));
    return 0;
}
