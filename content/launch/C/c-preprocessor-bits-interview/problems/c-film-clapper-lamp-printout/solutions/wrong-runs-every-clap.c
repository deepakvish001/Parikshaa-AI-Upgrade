#include <stdio.h>
#include <string.h>

static unsigned long long take = 0;

static unsigned one(unsigned lamps, unsigned phase) {
    lamps ^= 1u << phase;
    if (lamps & 128u) lamps ^= 3u;
    return lamps;
}

void shoot(unsigned s, long long n, unsigned *end, unsigned long long *lit) {
    static int seen[2048];
    if (n > 0) {
        unsigned v = s;
        unsigned long long all = 0;
        for (long long i = 0; i < n; i++) {
            v = one(v, (unsigned)(take % 8u));
            take++;
            for (int b = 0; b < 8; b++) all += (v >> b) & 1u;
        }
        *end = v;
        *lit = all;
        return;
    }
    static unsigned at[2100];
    static unsigned long long sum[2100];
    unsigned lamps = s, phase = (unsigned)(take % 8u);
    take += (unsigned long long)n;
    memset(seen, -1, sizeof seen);
    at[0] = lamps;
    sum[0] = 0;
    seen[lamps * 8 + phase] = 0;
    for (int step = 1;; step++) {
        lamps = one(lamps, phase);
        phase = (phase + 1) % 8;
        unsigned long long total = sum[step - 1];
        for (unsigned x = lamps; x; x &= x - 1) total++;
        at[step] = lamps;
        sum[step] = total;
        if (step == n) {
            *end = lamps;
            *lit = total;
            return;
        }
        int first = seen[lamps * 8 + phase];
        if (first >= 0) {
            long long size = step - first;
            long long loops = (n - first) / size;
            long long extra = (n - first) % size;
            *lit = sum[first] + (unsigned long long)loops * (total - sum[first]) + (sum[first + extra] - sum[first]);
            *end = at[first + extra];
            return;
        }
        seen[lamps * 8 + phase] = step;
    }
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        unsigned s, end;
        long long n;
        unsigned long long lit;
        if (scanf("%u %lld", &s, &n) != 2) break;
        shoot(s, n, &end, &lit);
        printf("%u %llu\n", end, lit);
    }
    return 0;
}
