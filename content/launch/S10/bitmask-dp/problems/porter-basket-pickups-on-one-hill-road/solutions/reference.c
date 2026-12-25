#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* load i goes from a[i] to b[i] and weighs w[i]. Return the smallest time. */
long long fastest_trip(int k, long long cap, long long start, long long up, long long down, const long long* a, const long long* b, const long long* w) {
    int m = 2 * k + 1;
    long long place[20];
    place[0] = start;
    for (int i = 0; i < k; i++) {
        place[2 * i + 1] = a[i];
        place[2 * i + 2] = b[i];
    }
    int power[12] = {1};
    for (int i = 0; i < k; i++) power[i + 1] = power[i] * 3;
    long long* dp = (long long*)malloc(sizeof(long long) * power[k] * m);
    for (int s = 0; s < power[k] * m; s++) dp[s] = -1;
    dp[0] = 0;
    for (int code = 0; code < power[k]; code++) {
        long long weight = 0;
        for (int i = 0; i < k; i++)
            if (code / power[i] % 3 == 1) weight += w[i];
        for (int at = 0; at < m; at++) {
            long long time = dp[code * m + at];
            if (time < 0) continue;
            for (int i = 0; i < k; i++) {
                int d = code / power[i] % 3;
                if (d == 2 || (d == 0 && weight + w[i] > cap)) continue;
                int to = 2 * i + 1 + d;
                long long step = place[to] > place[at] ? (place[to] - place[at]) * up : (place[at] - place[to]) * down;
                long long* slot = &dp[(code + power[i]) * m + to];
                if (*slot < 0 || time + step < *slot) *slot = time + step;
            }
        }
    }
    long long best = -1;
    for (int at = 0; at < m; at++) {
        long long time = dp[(power[k] - 1) * m + at];
        if (time >= 0 && (best < 0 || time < best)) best = time;
    }
    free(dp);
    return best;
}

int main(void) {
    int k;
    long long cap, start, up, down, a[10], b[10], w[10];
    if (scanf("%d %lld %lld %lld %lld", &k, &cap, &start, &up, &down) != 5) return 0;
    for (int i = 0; i < k; i++) scanf("%lld %lld %lld", &a[i], &b[i], &w[i]);
    printf("%lld\n", fastest_trip(k, cap, start, up, down, a, b, w));
    return 0;
}
