#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int time, stand;
} Side;

static int larger_first(const void* a, const void* b) {
    return ((const Side*)b)->time - ((const Side*)a)->time;
}

static int head[50005], nxt[100010], to[100010], order[50005], up[50005], down[50005], above[50005], before[50005], after[50005];
static Side sides[50005];

/* d[i] is the chart time of stand i+1; line i joins u[i] and v[i]. Writes n minutes into out. */
void spread_times(int n, const int* d, const int* u, const int* v, int* out) {
    int edges = 0;
    for (int i = 0; i < n; i++) {
        head[i] = -1;
        down[i] = above[i] = out[i] = 0;
    }
    for (int i = 0; i < n - 1; i++) {
        int a = u[i] - 1, b = v[i] - 1;
        to[edges] = b;
        nxt[edges] = head[a];
        head[a] = edges++;
        to[edges] = a;
        nxt[edges] = head[b];
        head[b] = edges++;
    }
    order[0] = 0;
    up[0] = -1;
    int size = 1;
    for (int at = 0; at < size; at++) {
        int x = order[at];
        for (int e = head[x]; e >= 0; e = nxt[e])
            if (to[e] != up[x]) {
                up[to[e]] = x;
                order[size++] = to[e];
            }
    }
    for (int at = n - 1; at >= 0; at--) {
        int x = order[at], count = 0;
        for (int e = head[x]; e >= 0; e = nxt[e])
            if (to[e] != up[x]) sides[count++].time = down[to[e]];
        qsort(sides, count, sizeof(Side), larger_first);
        for (int i = 1; i <= count; i++)
            if (d[x] + sides[i - 1].time + i > down[x]) down[x] = d[x] + sides[i - 1].time + i;
    }
    for (int at = 0; at < n; at++) {
        int x = order[at], deg = 0;
        for (int e = head[x]; e >= 0; e = nxt[e]) {
            sides[deg].stand = to[e];
            sides[deg].time = to[e] == up[x] ? above[x] : down[to[e]];
            deg++;
        }
        qsort(sides, deg, sizeof(Side), larger_first);
        before[0] = 0;
        for (int i = 1; i <= deg; i++) before[i] = sides[i - 1].time + i > before[i - 1] ? sides[i - 1].time + i : before[i - 1];
        after[deg + 1] = 0;
        for (int i = deg; i >= 1; i--) after[i] = sides[i - 1].time + i > after[i + 1] ? sides[i - 1].time + i : after[i + 1];
        if (deg) out[x] = d[x] + before[deg];
        for (int i = 1; i <= deg; i++) {
            int y = sides[i - 1].stand;
            if (y != up[x] && deg > 1) above[y] = d[x] + (before[i - 1] > after[i + 1] - 1 ? before[i - 1] : after[i + 1] - 1);
        }
    }
}

int main(void) {
    static int d[50005], u[50005], v[50005], out[50005];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &d[i]);
    for (int i = 0; i < n - 1; i++) scanf("%d %d", &u[i], &v[i]);
    spread_times(n, d, u, v, out);
    for (int i = 0; i < n; i++) printf("%d%c", out[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
