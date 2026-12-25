#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *head, *next_item, *item, *up, *members, *credit, *joined;
static int used, top;

static void put(int node, int lo, int hi, int l, int r, int lane) {
    if (r < lo || hi < l) return;
    if (l <= lo && hi <= r) {
        item[used] = lane;
        next_item[used] = head[node];
        head[node] = used++;
        return;
    }
    int mid = (lo + hi) / 2;
    put(2 * node, lo, mid, l, r, lane);
    put(2 * node + 1, mid + 1, hi, l, r, lane);
}

static int root(int x) {
    while (up[x] != x) x = up[x];
    return x;
}

static void walk(int node, int lo, int hi, const int* lanes) {
    int mark = top;
    for (int k = head[node]; k >= 0; k = next_item[k]) {
        int a = root(lanes[4 * item[k]]), b = root(lanes[4 * item[k] + 1]);
        if (a == b) continue;
        if (members[a] < members[b]) {
            int t = a;
            a = b;
            b = t;
        }
        credit[b] -= credit[a];
        up[b] = a;
        members[a] += members[b];
        joined[top++] = b;
    }
    if (lo == hi) {
        credit[root(1)]++;
    } else {
        int mid = (lo + hi) / 2;
        walk(2 * node, lo, mid, lanes);
        walk(2 * node + 1, mid + 1, hi, lanes);
    }
    while (top > mark) {
        int b = joined[--top];
        int a = up[b];
        credit[b] += credit[a];
        members[a] -= members[b];
        up[b] = b;
    }
}

/* lanes[4*i .. 4*i+3] are u, v, l, r. Fill answer[0..n-1] for workshops 1..n. */
void reach_days(int n, int days, int m, const int* lanes, int* answer) {
    head = (int*)malloc(4 * days * sizeof(int));
    for (int i = 0; i < 4 * days; i++) head[i] = -1;
    next_item = (int*)malloc((size_t)(m + 1) * 40 * sizeof(int));
    item = (int*)malloc((size_t)(m + 1) * 40 * sizeof(int));
    used = 0;
    top = 0;
    for (int i = 0; i < m; i++) put(1, 1, days, lanes[4 * i + 2], lanes[4 * i + 3], i);
    up = (int*)malloc((n + 1) * sizeof(int));
    members = (int*)malloc((n + 1) * sizeof(int));
    credit = (int*)calloc(n + 1, sizeof(int));
    joined = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) {
        up[i] = i;
        members[i] = 1;
    }
    walk(1, 1, days, lanes);
    for (int i = 0; i < n; i++) answer[i] = credit[i + 1];
}

int main(void) {
    int n, m, days;
    if (scanf("%d %d %d", &n, &m, &days) != 3) return 0;
    int* lanes = (int*)malloc((4 * m + 1) * sizeof(int));
    for (int i = 0; i < 4 * m; i++) scanf("%d", &lanes[i]);
    int* answer = (int*)malloc(n * sizeof(int));
    reach_days(n, days, m, lanes, answer);
    for (int i = 0; i < n; i++) printf("%d%c", answer[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
