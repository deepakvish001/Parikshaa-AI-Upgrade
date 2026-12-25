#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *up, *many, *hung, joins = 0, limit;
static char *front, *back;
static const int (*tunnel)[2];
static long long total = 0;

static int join(int i) {
    int a = tunnel[i - 1][0], b = tunnel[i - 1][1];
    while (up[a] != a) a = up[a];
    while (up[b] != b) b = up[b];
    if (a == b) return 0;
    if (many[a] > many[b]) {
        int t = a;
        a = b;
        b = t;
    }
    up[a] = b;
    many[b] += many[a];
    hung[joins++] = a;
    return 1;
}

static void undo(int mark) {
    while (joins > mark) {
        int a = hung[--joins];
        many[up[a]] -= many[a];
        up[a] = a;
    }
}

/* open now: the tunnels before lo and after last; no l in lo..hi has a safe r above last */
static void solve(int lo, int hi, int last) {
    if (lo > hi) return;
    if (joins >= limit) {
        total += (long long)(hi - lo + 1) * (2LL * last - lo - hi + 2) / 2;
        return;
    }
    int mark = joins, mid = (lo + hi) / 2, r = last;
    for (int i = lo; i < mid; i++) {
        if (front[i]) join(i);
    }
    while (joins < limit) {
        if (back[r]) join(r);
        r--;
    }
    total += r - mid + 1;
    undo(mark);
    for (int i = r + 1; i <= last; i++) {
        if (back[i]) join(i);
    }
    solve(lo, mid - 1, r);
    undo(mark);
    for (int i = lo; i <= mid; i++) {
        if (front[i]) join(i);
    }
    solve(mid + 1, hi, last);
    undo(mark);
}

/* tunnels[i - 1] = {a, b} of tunnel i. Returns the number of safe runs. */
long long count_runs(int n, int k, int m, const int (*tunnels)[2]) {
    tunnel = tunnels;
    up = malloc((n + 1) * sizeof(int));
    many = malloc((n + 1) * sizeof(int));
    hung = malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) {
        up[i] = i;
        many[i] = 1;
    }
    /* front, back: the tunnels that join two groups when they are opened from the first or from the last one on */
    front = calloc(m + 1, 1);
    back = calloc(m + 1, 1);
    for (int i = 1; i <= m; i++) front[i] = (char)join(i);
    if (n - joins > k) return 0;
    undo(0);
    for (int i = m; i >= 1; i--) back[i] = (char)join(i);
    undo(0);
    limit = n - k; /* at most k groups means at least this many joins */
    solve(1, m, m);
    return total;
}

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    int (*tunnels)[2] = malloc(m * sizeof(*tunnels));
    for (int i = 0; i < m; i++) scanf("%d %d", &tunnels[i][0], &tunnels[i][1]);
    printf("%lld\n", count_runs(n, k, m, (const int (*)[2])tunnels));
    return 0;
}
