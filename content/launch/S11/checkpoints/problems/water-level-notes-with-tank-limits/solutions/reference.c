#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int parent[20005];
static long long diff[20005];

static int find_root(int v) {
    if (parent[v] == v) return v;
    int r = find_root(parent[v]);
    if (parent[v] != r) diff[v] += diff[parent[v]];
    parent[v] = r;
    return r;
}

void check_notes(int n, const int* h, int q, const int (*notes)[3], long long* result) {
    static long long low[20005], high[20005];
    static int sz[20005];
    for (int v = 1; v <= n; v++) {
        parent[v] = v;
        sz[v] = 1;
        low[v] = 0;
        high[v] = h[v - 1];
    }
    for (int i = 0; i < q; i++) {
        int x = notes[i][0], y = notes[i][1];
        long long d = notes[i][2];
        int a = find_root(x), b = find_root(y);
        long long px = diff[x], py = diff[y], answer = 0;
        if (a == b) {
            if (py - px == d) answer = high[a] - low[a] + 1;
        } else {
            long long shift = px + d - py;
            if (sz[a] < sz[b]) {
                int t = a;
                a = b;
                b = t;
                shift = -shift;
            }
            long long lo = low[a] > low[b] - shift ? low[a] : low[b] - shift;
            long long hi = high[a] < high[b] - shift ? high[a] : high[b] - shift;
            if (lo <= hi) {
                parent[b] = a;
                diff[b] = shift;
                sz[a] += sz[b];
                low[a] = lo;
                high[a] = hi;
                answer = hi - lo + 1;
            }
        }
        result[i] = answer;
    }
}

static int heights[20005];
static int all_notes[20005][3];
static long long answers[20005];

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &heights[i]);
    for (int i = 0; i < q; i++) scanf("%d %d %d", &all_notes[i][0], &all_notes[i][1], &all_notes[i][2]);
    check_notes(n, heights, q, (const int (*)[3])all_notes, answers);
    for (int i = 0; i < q; i++) printf("%lld\n", answers[i]);
    return 0;
}
