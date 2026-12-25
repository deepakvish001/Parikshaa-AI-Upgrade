#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Lane i joins ea[i] and eb[i] with length ew[i]. Write the longest repeat-free length from u[i] to v[i] into out[i]. */
void longest_walks(int n, int m, const int* ea, const int* eb, const int* ew, int q, const int* u, const int* v, long long* out) {
    static int first[25001], nxt[75000], disc[25001], low[25001], door[25001], block[25001];
    static int depth[25001], head[25001], work[25001], stk[25001], done[25001], jump[15][25001];
    static long long deep[25001], loop[25001], pos[25001], lengths[25001], far[25001];
    for (int i = 1; i <= n; i++) first[i] = -1;
    for (int c = 0; c < 2 * m; c++) {
        int from = c % 2 ? eb[c / 2] : ea[c / 2];
        nxt[c] = first[from];
        first[from] = c;
    }
    int wn = 1, sn = 0, dn = 0, blocks = 0, timer = 1;
    work[0] = 1;
    head[1] = 1;
    door[1] = -1;
    disc[1] = low[1] = 1;
    while (wn > 0) {
        int x = work[wn - 1];
        int c = first[x];
        if (c >= 0) {
            first[x] = nxt[c];
            int i = c / 2, to = c % 2 ? ea[i] : eb[i];
            long long w = ew[i];
            if (!disc[to]) {
                disc[to] = low[to] = ++timer;
                deep[to] = deep[x] + w;
                head[to] = x;
                door[to] = i;
                stk[sn++] = to;
                work[wn++] = to;
            } else if (i != door[x] && disc[to] < disc[x]) {
                if (disc[to] < low[x]) low[x] = disc[to];
                loop[x] = deep[x] - deep[to] + w;
            }
            continue;
        }
        wn--;
        if (x == 1) continue;
        int p = head[x];
        if (low[x] < low[p]) low[p] = low[x];
        if (low[x] >= disc[p]) {
            blocks++;
            long long length = 0;
            int y;
            do {
                y = stk[--sn];
                head[y] = p;
                block[y] = blocks;
                pos[y] = deep[y] - deep[p];
                if (loop[y] > length) length = loop[y];
                done[dn++] = y;
            } while (y != x);
            lengths[blocks] = length;
        }
    }
    for (int k = 0; k < 15; k++) jump[k][1] = 1;
    for (int i = dn - 1; i >= 0; i--) {
        int y = done[i];
        long long other = lengths[block[y]] - pos[y];
        depth[y] = depth[head[y]] + 1;
        far[y] = far[head[y]] + (pos[y] > other ? pos[y] : other);
        jump[0][y] = head[y];
        for (int k = 1; k < 15; k++) jump[k][y] = jump[k - 1][jump[k - 1][y]];
    }
    for (int j = 0; j < q; j++) {
        int a = u[j], b = v[j];
        if (depth[a] < depth[b]) {
            a = v[j];
            b = u[j];
        }
        int x = a, y = b, gap = depth[a] - depth[b];
        for (int k = 0; k < 15; k++)
            if (gap >> k & 1) x = jump[k][x];
        if (x == y) {
            out[j] = far[a] - far[b];
            continue;
        }
        for (int k = 14; k >= 0; k--)
            if (jump[k][x] != jump[k][y]) {
                x = jump[k][x];
                y = jump[k][y];
            }
        if (block[x] == block[y]) {
            long long apart = llabs(pos[x] - pos[y]), other = lengths[block[x]] - apart;
            out[j] = far[a] - far[x] + far[b] - far[y] + (apart > other ? apart : other);
        } else {
            out[j] = far[a] + far[b] - 2 * far[head[x]];
        }
    }
}

int main(void) {
    static int ea[37500], eb[37500], ew[37500], u[15000], v[15000];
    static long long out[15000];
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d %d", &ea[i], &eb[i], &ew[i]);
    for (int i = 0; i < q; i++) scanf("%d %d", &u[i], &v[i]);
    longest_walks(n, m, ea, eb, ew, q, u, v, out);
    for (int i = 0; i < q; i++) printf("%lld\n", out[i]);
    return 0;
}
