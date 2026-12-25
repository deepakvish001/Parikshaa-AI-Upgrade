#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *head_of, *depth_of, *parent_of, *tin_of;
static int *first, *to, *after, arrows;

static void arrow(int x, int y) {
    to[arrows] = y;
    after[arrows] = first[x];
    first[x] = arrows++;
}

static int meet(int u, int v) {
    while (head_of[u] != head_of[v]) {
        if (depth_of[head_of[u]] < depth_of[head_of[v]]) { int t = u; u = v; v = t; }
        u = parent_of[head_of[u]];
    }
    return depth_of[u] < depth_of[v] ? u : v;
}

static int by_tin(const void* a, const void* b) { return tin_of[*(const int*)a] - tin_of[*(const int*)b]; }

/* channels: u, v pairs. ships holds the fleets one after another, sizes their lengths. */
void splitters(int n, int m, const int* channels, int q, const int* sizes, int* ships, int* answers) {
    int all = 2 * n + 1;
    first = (int*)malloc(all * sizeof(int));
    to = (int*)malloc((2 * m + 4 * n) * sizeof(int));
    after = (int*)malloc((2 * m + 4 * n) * sizeof(int));
    for (int x = 0; x < all; x++) first[x] = -1;
    arrows = 0;
    for (int i = 0; i < m; i++) {
        arrow(channels[2 * i], channels[2 * i + 1]);
        arrow(channels[2 * i + 1], channels[2 * i]);
    }
    int* low = (int*)calloc(n + 1, sizeof(int));
    int* seen = (int*)calloc(n + 1, sizeof(int));
    int* at = (int*)malloc((n + 1) * sizeof(int));
    int* from = (int*)calloc(n + 1, sizeof(int));
    int* stack = (int*)malloc(all * sizeof(int));
    int* work = (int*)malloc((n + 1) * sizeof(int));
    int* degree = (int*)calloc(all, sizeof(int));
    int* link = (int*)malloc(4 * n * sizeof(int));
    for (int x = 1; x <= n; x++) at[x] = first[x];
    int top = 0, deep = 0, clock = 1, blocks = n + 1, links = 0;
    stack[top++] = 1;
    work[deep++] = 1;
    seen[1] = low[1] = 1;
    while (deep > 0) {
        int x = work[deep - 1];
        if (at[x] >= 0) {
            int y = to[at[x]];
            at[x] = after[at[x]];
            if (!seen[y]) {
                seen[y] = low[y] = ++clock;
                from[y] = x;
                stack[top++] = y;
                work[deep++] = y;
            } else if (seen[y] < low[x]) {
                low[x] = seen[y];
            }
            continue;
        }
        deep--;
        int p = from[x];
        if (!p) continue;
        if (low[x] < low[p]) low[p] = low[x];
        if (low[x] >= seen[p]) {
            int block = blocks++, y;
            link[2 * links] = p; link[2 * links + 1] = block; links++;
            do {
                y = stack[--top];
                link[2 * links] = y; link[2 * links + 1] = block; links++;
            } while (y != x);
        }
    }
    for (int x = 0; x < all; x++) first[x] = -1;
    arrows = 0;
    for (int i = 0; i < links; i++) {
        arrow(link[2 * i], link[2 * i + 1]);
        arrow(link[2 * i + 1], link[2 * i]);
        degree[link[2 * i]]++;
    }
    int* mark = (int*)calloc(all, sizeof(int));
    int* above = (int*)calloc(all, sizeof(int));
    int* size = (int*)calloc(all, sizeof(int));
    int* heavy = (int*)calloc(all, sizeof(int));
    int* order = (int*)malloc(all * sizeof(int));
    parent_of = (int*)calloc(all, sizeof(int));
    depth_of = (int*)calloc(all, sizeof(int));
    head_of = (int*)calloc(all, sizeof(int));
    tin_of = (int*)calloc(all, sizeof(int));
    for (int x = 1; x <= n; x++) mark[x] = degree[x] > 1;
    above[1] = mark[1];
    int placed = 0;
    top = 0;
    stack[top++] = 1;
    while (top > 0) {
        int x = stack[--top];
        tin_of[x] = placed;
        order[placed++] = x;
        for (int e = first[x]; e >= 0; e = after[e]) {
            int y = to[e];
            if (y == parent_of[x]) continue;
            parent_of[y] = x;
            depth_of[y] = depth_of[x] + 1;
            above[y] = above[x] + mark[y];
            stack[top++] = y;
        }
    }
    for (int k = placed - 1; k >= 0; k--) {
        int x = order[k], p = parent_of[x];
        size[x] += 1;
        if (!p) continue;
        size[p] += size[x];
        if (!heavy[p] || size[x] > size[heavy[p]]) heavy[p] = x;
    }
    for (int k = 0; k < placed; k++) {
        int x = order[k];
        if (!head_of[x])
            for (int y = x; y; y = heavy[y]) head_of[y] = x;
    }
    int start = 0;
    for (int f = 0; f < q; f++) {
        int k = sizes[f];
        int* s = ships + start;
        start += k;
        answers[f] = 0;
        if (k < 2) continue;
        qsort(s, k, sizeof(int), by_tin);
        long long walk = 0;
        for (int i = 0; i < k; i++) {
            int u = s[(i + k - 1) % k], v = s[i];
            walk += above[u] + above[v] - 2 * above[meet(u, v)];
        }
        int high = meet(s[0], s[k - 1]);
        int total = (int)(walk / 2) + mark[high];
        for (int i = 0; i < k; i++) {
            int x = s[i];
            if (!mark[x]) continue;
            if (x == high) {
                if (meet(s[1], s[k - 1]) != x) total--;
            } else if (i == k - 1 || tin_of[s[i + 1]] >= tin_of[x] + size[x]) {
                total--;
            }
        }
        answers[f] = total;
    }
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int* channels = (int*)malloc(2 * m * sizeof(int));
    for (int i = 0; i < 2 * m; i++) scanf("%d", &channels[i]);
    int* sizes = (int*)malloc(q * sizeof(int));
    int* ships = (int*)malloc(60005 * sizeof(int));
    int total = 0;
    for (int f = 0; f < q; f++) {
        scanf("%d", &sizes[f]);
        for (int i = 0; i < sizes[f]; i++) scanf("%d", &ships[total++]);
    }
    int* answers = (int*)malloc(q * sizeof(int));
    splitters(n, m, channels, q, sizes, ships, answers);
    for (int f = 0; f < q; f++) printf("%d\n", answers[f]);
    return 0;
}
