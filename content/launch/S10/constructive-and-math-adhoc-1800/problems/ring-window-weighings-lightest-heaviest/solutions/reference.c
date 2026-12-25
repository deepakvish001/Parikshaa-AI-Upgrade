#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes heaviest and then the n weights into out, and returns how many numbers it wrote. */
int rebuild_ring(int n, int k, const long long* b, long long* out) {
    int g = n, r = k;
    while (r) {
        int t = g % r;
        g = r;
        r = t;
    }
    long long* rise = (long long*)calloc(n, sizeof(long long));
    long long* low = (long long*)calloc(g, sizeof(long long));
    long long* high = (long long*)calloc(g, sizeof(long long));
    out[0] = -1;
    for (int start = 0; start < g; start++) {
        int at = start;
        long long value = 0;
        for (int step = 0; step < n / g; step++) {
            rise[at] = value;
            if (-value > low[start]) low[start] = -value;
            if (value > high[start]) high[start] = value;
            value += b[(at + 1) % n] - b[at];
            at = (at + k) % n;
        }
        if (value != 0) return 1;
    }
    long long first = 0;
    for (int j = 0; j < k; j++) first += rise[j];
    long long times = k / g, rest = b[0] - first;
    if (rest % times != 0) return 1;
    long long need = rest / times, lows = 0, highs = 0;
    for (int s = 0; s < g; s++) {
        lows += low[s];
        highs += high[s];
    }
    if (need < lows) return 1;
    long long top = (need + highs + g - 1) / g;
    for (int s = 0; s < g; s++)
        if (low[s] + high[s] > top) top = low[s] + high[s];
    long long extra = need - lows;
    for (int s = 0; s < g; s++) {
        long long room = top - high[s] - low[s];
        long long add = extra < room ? extra : room;
        low[s] += add;
        extra -= add;
    }
    out[0] = top;
    for (int i = 0; i < n; i++) out[i + 1] = low[i % g] + rise[i];
    free(rise); free(low); free(high);
    return n + 1;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    long long* b = (long long*)calloc(n, sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &b[i]);
    long long* out = (long long*)calloc(n + 1, sizeof(long long));
    int m = rebuild_ring(n, k, b, out);
    printf("%lld\n", out[0]);
    for (int i = 1; i < m; i++) printf("%lld%s", out[i], i + 1 < m ? " " : "\n");
    free(b); free(out);
    return 0;
}
