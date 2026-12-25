#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int head[30005], nxt[60010], to[60010], weight[60010];
static int gone[30005], size_of[30005], todo[30005], order[30005], from[30005], at[30005], par[30005];
static long long sum[30005], low[30005], high[30005], every_low[30005], firsts[30005], lows[30005];

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return x < y ? -1 : x > y;
}

static int at_least(const long long* sorted, int length, long long need) {
    int lo = 0, hi = length;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (sorted[mid] < need) lo = mid + 1;
        else hi = mid;
    }
    return length - lo;
}

/* Lane i is lanes[3i], lanes[3i+1], lanes[3i+2] = a, b, c. Returns the number of good ordered pairs. */
long long good_trips(int n, long long h, const int* lanes) {
    for (int v = 0; v <= n; v++) head[v] = -1;
    int edges = 0;
    for (int i = 0; i < n - 1; i++) {
        int a = lanes[3 * i], b = lanes[3 * i + 1], c = lanes[3 * i + 2];
        to[edges] = b, weight[edges] = c, nxt[edges] = head[a], head[a] = edges++;
        to[edges] = a, weight[edges] = c, nxt[edges] = head[b], head[b] = edges++;
    }
    int waiting = 0;
    todo[waiting++] = 1;
    long long total = 0;
    while (waiting > 0) {
        int start = todo[--waiting];
        order[0] = start;
        from[start] = 0;
        int whole = 1;
        for (int i = 0; i < whole; i++) {
            int v = order[i];
            for (int e = head[v]; e >= 0; e = nxt[e]) {
                int u = to[e];
                if (u != from[v] && !gone[u]) {
                    from[u] = v;
                    order[whole++] = u;
                }
            }
        }
        for (int i = 0; i < whole; i++) size_of[order[i]] = 1;
        for (int i = whole - 1; i > 0; i--) size_of[from[order[i]]] += size_of[order[i]];
        int centre = 0;
        for (int i = 0; i < whole; i++)
            if (size_of[order[i]] * 2 >= whole) centre = order[i];
        gone[centre] = 1;
        int all = 0, good = 0;
        every_low[all++] = 0;
        for (int f = head[centre]; f >= 0; f = nxt[f]) {
            int child = to[f];
            if (gone[child]) continue;
            todo[waiting++] = child;
            at[0] = child;
            par[0] = centre;
            sum[0] = weight[f];
            low[0] = weight[f] < 0 ? weight[f] : 0;
            high[0] = weight[f] > 0 ? weight[f] : 0;
            int found = 1;
            for (int i = 0; i < found; i++) {
                int v = at[i];
                for (int e = head[v]; e >= 0; e = nxt[e]) {
                    int u = to[e];
                    if (u != par[i] && !gone[u]) {
                        long long t = sum[i] + weight[e];
                        at[found] = u;
                        par[found] = v;
                        sum[found] = t;
                        low[found] = t < low[i] ? t : low[i];
                        high[found] = t > high[i] ? t : high[i];
                        found++;
                    }
                }
            }
            memcpy(lows, low, sizeof(long long) * found);
            qsort(lows, found, sizeof(long long), by_value);
            for (int i = 0; i < found; i++) {
                every_low[all++] = lows[i];
                if (h + sum[i] - high[i] >= 0) {
                    firsts[good++] = -h - sum[i];
                    total -= at_least(lows, found, -h - sum[i]);
                }
            }
        }
        qsort(every_low, all, sizeof(long long), by_value);
        for (int i = 0; i < good; i++) total += at_least(every_low, all, firsts[i]);
        total += at_least(every_low, all, -h) - 1;
    }
    return total;
}

int main(void) {
    int n;
    long long h;
    if (scanf("%d %lld", &n, &h) != 2) return 0;
    static int lanes[90005];
    for (int i = 0; i < 3 * (n - 1); i++) scanf("%d", &lanes[i]);
    printf("%lld\n", good_trips(n, h, lanes));
    return 0;
}
