#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *parent, *size_;
static int find_root(int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}
static int below(const int* row, int len, int v) {
    int a = 0, b = len;
    while (a < b) {
        int mid = (a + b) / 2;
        if (row[mid] < v) a = mid + 1;
        else b = mid;
    }
    return a;
}
static int unite(int u, int v, int* child) {
    int a = find_root(u - 1), b = find_root(v - 1);
    if (a == b) return -1;
    if (size_[a] < size_[b]) {
        int t = a;
        a = b;
        b = t;
    }
    parent[b] = a;
    size_[a] += size_[b];
    *child = b;
    return a;
}

/* links has m pairs, who has q quadruples u, lo, hi, k. Writes the days into out. */
void first_days(int n, const int* h, int m, const int* links, int q, const int* who, int* out) {
    parent = (int*)malloc(n * sizeof(int));
    size_ = (int*)malloc(n * sizeof(int));
    int* nxt = (int*)malloc(n * sizeof(int));
    int* tail = (int*)malloc(n * sizeof(int));
    int* place = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        parent[i] = tail[i] = i;
        size_[i] = 1;
        nxt[i] = -1;
    }
    for (int d = 0; d < m; d++) {
        int b, a = unite(links[2 * d], links[2 * d + 1], &b);
        if (a >= 0) {
            nxt[tail[a]] = b;
            tail[a] = tail[b];
        }
    }
    int base = 1;
    while (base < n) base *= 2;
    int** tree = (int**)calloc(2 * base, sizeof(int*));
    int* len = (int*)calloc(2 * base, sizeof(int));
    int filled = 0;
    for (int root = 0; root < n; root++)
        if (find_root(root) == root)
            for (int x = root; x >= 0; x = nxt[x]) {
                place[x] = filled;
                tree[base + filled] = (int*)malloc(sizeof(int));
                tree[base + filled][0] = h[x];
                len[base + filled++] = 1;
            }
    for (int i = base - 1; i > 0; i--) {
        int p = len[2 * i], s = len[2 * i + 1];
        len[i] = p + s;
        tree[i] = (int*)malloc((p + s + 1) * sizeof(int));
        for (int x = 0, y = 0; x + y < p + s; ) {
            if (y == s || (x < p && tree[2 * i][x] <= tree[2 * i + 1][y])) {
                tree[i][x + y] = tree[2 * i][x];
                x++;
            } else {
                tree[i][x + y] = tree[2 * i + 1][y];
                y++;
            }
        }
    }
    int* head = (int*)malloc((m + 1) * sizeof(int));
    int* next = (int*)malloc(q * sizeof(int));
    int* hi = (int*)malloc(q * sizeof(int));
    for (int j = 0; j < q; j++) {
        out[j] = 0;
        hi[j] = m + 1;
    }
    while (1) {
        int active = 0;
        for (int d = 0; d <= m; d++) head[d] = -1;
        for (int j = 0; j < q; j++)
            if (out[j] < hi[j]) {
                int mid = (out[j] + hi[j]) / 2;
                next[j] = head[mid];
                head[mid] = j;
                active = 1;
            }
        if (!active) break;
        for (int i = 0; i < n; i++) {
            parent[i] = i;
            size_[i] = 1;
        }
        for (int day = 0; day <= m; day++) {
            if (day) {
                int b;
                unite(links[2 * day - 2], links[2 * day - 1], &b);
            }
            for (int j = head[day]; j >= 0; j = next[j]) {
                const int* w = who + 4 * j;
                int root = find_root(w[0] - 1), got = 0;
                for (int a = place[root] + base, b = a + size_[root]; a < b; a /= 2, b /= 2) {
                    if (a & 1) {
                        got += below(tree[a], len[a], w[2] + 1) - below(tree[a], len[a], w[1]);
                        a++;
                    }
                    if (b & 1) {
                        --b;
                        got += below(tree[b], len[b], w[2] + 1) - below(tree[b], len[b], w[1]);
                    }
                }
                if (got >= w[3]) hi[j] = day;
                else out[j] = day + 1;
            }
        }
    }
    for (int j = 0; j < q; j++)
        if (out[j] > m) out[j] = -1;
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int* h = (int*)malloc(n * sizeof(int));
    int* links = (int*)malloc((2 * m + 1) * sizeof(int));
    int* who = (int*)malloc(4 * q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    for (int i = 0; i < 2 * m; i++) scanf("%d", &links[i]);
    for (int i = 0; i < 4 * q; i++) scanf("%d", &who[i]);
    int* out = (int*)malloc(q * sizeof(int));
    first_days(n, h, m, links, q, who, out);
    for (int j = 0; j < q; j++) printf("%d\n", out[j]);
    return 0;
}
