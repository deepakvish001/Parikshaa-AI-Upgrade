#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int jump[16][70000], depth[70000];

static void place(int x, int p) {
    depth[x] = depth[p] + 1;
    jump[0][x] = p;
    for (int k = 1; k < 16; k++) jump[k][x] = jump[k - 1][jump[k - 1][x]];
}

static int dist(int x, int y) {
    int sum = depth[x] + depth[y];
    if (depth[x] < depth[y]) {
        int t = x;
        x = y;
        y = t;
    }
    int gap = depth[x] - depth[y];
    for (int k = 0; k < 16; k++)
        if (gap >> k & 1) x = jump[k][x];
    if (x != y) {
        for (int k = 15; k >= 0; k--)
            if (jump[k][x] != jump[k][y]) {
                x = jump[k][x];
                y = jump[k][y];
            }
        x = jump[0][x];
    }
    return sum - 2 * depth[x];
}
/* Passage i joins eu[i] and ev[i]. Write three characters and '\0' into out[i] for question (a[i], b[i], c[i]). */
void middle_rooms(int n, int m, const int* eu, const int* ev, int q, const int* a, const int* b, const int* c, char (*out)[4]) {
    static int head[30001], nxt[80000], to[80000], disc[30001], low[30001], up[30001];
    static int work[30001], stk[30001], heads[30001], start[30002], members[30001];
    int cnt = 0;
    for (int i = 1; i <= n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        to[cnt] = ev[i];
        nxt[cnt] = head[eu[i]];
        head[eu[i]] = cnt++;
        to[cnt] = eu[i];
        nxt[cnt] = head[ev[i]];
        head[ev[i]] = cnt++;
    }
    int wn = 1, sn = 0, blocks = 0, mn = 0, timer = 1;
    work[0] = 1;
    disc[1] = low[1] = 1;
    while (wn > 0) {
        int room = work[wn - 1];
        int e = head[room];
        if (e >= 0) {
            head[room] = nxt[e];
            int v = to[e];
            if (!disc[v]) {
                disc[v] = low[v] = ++timer;
                up[v] = room;
                stk[sn++] = v;
                work[wn++] = v;
            } else if (v != up[room] && disc[v] < low[room]) {
                low[room] = disc[v];
            }
            continue;
        }
        wn--;
        int p = up[room];
        if (!p) continue;
        if (low[room] < low[p]) low[p] = low[room];
        if (low[room] >= disc[p]) {
            heads[blocks] = p;
            start[blocks] = mn;
            do {
                members[mn++] = stk[--sn];
            } while (members[mn - 1] != room);
            blocks++;
        }
    }
    start[blocks] = mn;
    for (int k = 0; k < 16; k++) jump[k][1] = 1;
    for (int k = blocks - 1; k >= 0; k--) {
        place(n + 1 + k, heads[k]);
        for (int i = start[k]; i < start[k + 1]; i++) place(members[i], n + 1 + k);
    }
    for (int i = 0; i < q; i++) {
        int ab = dist(a[i], b[i]), ac = dist(a[i], c[i]), bc = dist(b[i], c[i]);
        out[i][0] = ab + ac - bc <= 2 ? '1' : '0';
        out[i][1] = ab + bc - ac <= 2 ? '1' : '0';
        out[i][2] = ac + bc - ab <= 2 ? '1' : '0';
        out[i][3] = 0;
    }
}

int main(void) {
    static int eu[40000], ev[40000], a[15000], b[15000], c[15000];
    static char out[15000][4];
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d", &eu[i], &ev[i]);
    for (int i = 0; i < q; i++) scanf("%d %d %d", &a[i], &b[i], &c[i]);
    middle_rooms(n, m, eu, ev, q, a, b, c, out);
    for (int i = 0; i < q; i++) puts(out[i]);
    return 0;
}
