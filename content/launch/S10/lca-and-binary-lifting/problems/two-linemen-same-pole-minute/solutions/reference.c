#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int depth[30005], up[16][30005];

static int meet(int a, int b) {
    if (depth[a] < depth[b]) { int t = a; a = b; b = t; }
    for (int j = 0; j < 16; j++)
        if ((depth[a] - depth[b]) >> j & 1) a = up[j][a];
    if (a == b) return a;
    for (int j = 15; j >= 0; j--)
        if (up[j][a] != up[j][b]) { a = up[j][a]; b = up[j][b]; }
    return up[0][a];
}

static int hops(int a, int b) {
    return depth[a] + depth[b] - 2 * depth[meet(a, b)];
}

static int middle(int a, int b, int c) {
    int best = meet(a, b), second = meet(a, c), third = meet(b, c);
    if (depth[second] > depth[best]) best = second;
    if (depth[third] > depth[best]) best = third;
    return best;
}

static int solve(int a, int b, int c, int d, int s) {
    int x = middle(a, b, c), y = middle(a, b, d);
    if (x == y && hops(c, x) + hops(x, d) != hops(c, d)) return -1;
    int first = hops(a, x), last = hops(a, y);
    if (first > last) {
        int t = x; x = y; y = t;
        t = first; first = last; last = t;
    }
    int span = last - first, cx = hops(c, x), cy = hops(c, y);
    if (cx < cy) return first == s + cx ? first : -1;
    int twice = s + cy + span - first;
    if (twice % 2 != 0 || twice < 0 || twice > 2 * span) return -1;
    return first + twice / 2;
}

/* trips holds q rows of a, b, c, d, s. Writes one minute (or -1) per pair into answers. */
void meet_minutes(int n, const int* parent, int q, int trips[][5], int* answers) {
    depth[1] = 0;
    up[0][1] = 1;
    for (int i = 2; i <= n; i++) {
        depth[i] = depth[parent[i]] + 1;
        up[0][i] = parent[i];
    }
    for (int j = 1; j < 16; j++)
        for (int i = 1; i <= n; i++) up[j][i] = up[j - 1][up[j - 1][i]];
    for (int i = 0; i < q; i++)
        answers[i] = solve(trips[i][0], trips[i][1], trips[i][2], trips[i][3], trips[i][4]);
}

int main(void) {
    static int parent[30005], trips[30005][5], answers[30005];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 0; i < q; i++)
        for (int j = 0; j < 5; j++) scanf("%d", &trips[i][j]);
    meet_minutes(n, parent, q, trips, answers);
    for (int i = 0; i < q; i++) printf("%d\n", answers[i]);
    return 0;
}
