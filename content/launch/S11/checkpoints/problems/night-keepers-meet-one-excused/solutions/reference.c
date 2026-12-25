#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int d, a, b;
} Far;

static int* low[20];
static int *at, *deep;
static Far* t[20];

static int apart(int i, int j) {
    int a = at[i], b = at[j];
    if (a == b) return 0;
    if (a > b) {
        int s = a;
        a = b;
        b = s;
    }
    int h = 31 - __builtin_clz(b - a);
    int x = low[h][a + 1], y = low[h][b - (1 << h) + 1];
    return deep[i] + deep[j] - 2 * (x < y ? x : y) + 2;
}

static Far joined(Far x, Far y) {
    if (x.d < 0) return y;
    if (y.d < 0) return x;
    Far best = x.d >= y.d ? x : y;
    int xs[2] = {x.a, x.b}, ys[2] = {y.a, y.b};
    for (int i = 0; i < 2; i++)
        for (int j = 0; j < 2; j++) {
            int d = apart(xs[i], ys[j]);
            if (d > best.d) {
                best.d = d;
                best.a = xs[i];
                best.b = ys[j];
            }
        }
    return best;
}

static Far block(int l, int r) {
    Far none = {-1, 0, 0};
    if (l > r) return none;
    int h = 31 - __builtin_clz(r - l + 1);
    return joined(t[h][l], t[h][r - (1 << h) + 1]);
}
/* Path k joins eu[k] and ev[k]; posts[0] is keeper 1's spot; meeting k is (ql[k], qr[k]). Write its time to out[k]. */
void meeting_times(int n, const int* eu, const int* ev, int m, const int* posts, int q, const int* ql, const int* qr, int* out) {
    int* head = malloc((n + 1) * sizeof(int));
    int* nxt = malloc(2 * n * sizeof(int));
    int* to = malloc(2 * n * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    int c = 0;
    for (int k = 0; k < n - 1; k++) {
        to[c] = ev[k];
        nxt[c] = head[eu[k]];
        head[eu[k]] = c++;
        to[c] = eu[k];
        nxt[c] = head[ev[k]];
        head[ev[k]] = c++;
    }
    int* depth = calloc(n + 1, sizeof(int));
    int* tin = calloc(n + 1, sizeof(int));
    int* up = calloc(n + 1, sizeof(int));
    int* order = malloc(n * sizeof(int));
    int* stack = malloc((n + 1) * sizeof(int));
    int top = 0, seen = 0;
    stack[top++] = 1;
    while (top > 0) {
        int x = stack[--top];
        tin[x] = seen;
        order[seen++] = depth[x];
        for (int k = head[x]; k >= 0; k = nxt[k]) {
            int y = to[k];
            if (y != up[x]) {
                up[y] = x;
                depth[y] = depth[x] + 1;
                stack[top++] = y;
            }
        }
    }
    low[0] = order;
    for (int h = 1, k = 1; 2 * k <= n; h++, k *= 2) {
        low[h] = malloc((n - 2 * k + 1) * sizeof(int));
        for (int i = 0; i < n - 2 * k + 1; i++) low[h][i] = low[h - 1][i] < low[h - 1][i + k] ? low[h - 1][i] : low[h - 1][i + k];
    }
    at = malloc(m * sizeof(int));
    deep = malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) {
        at[i] = tin[posts[i]];
        deep[i] = depth[posts[i]];
    }
    t[0] = malloc(m * sizeof(Far));
    for (int i = 0; i < m; i++) {
        t[0][i].d = 0;
        t[0][i].a = i;
        t[0][i].b = i;
    }
    for (int h = 1, k = 1; 2 * k <= m; h++, k *= 2) {
        t[h] = malloc((m - 2 * k + 1) * sizeof(Far));
        for (int i = 0; i < m - 2 * k + 1; i++) t[h][i] = joined(t[h - 1][i], t[h - 1][i + k]);
    }
    for (int k = 0; k < q; k++) {
        int l = ql[k] - 1, r = qr[k] - 1, time = 0;
        if (l < r) {
            Far far = block(l, r);
            Far first = joined(block(l, far.a - 1), block(far.a + 1, r));
            Far second = joined(block(l, far.b - 1), block(far.b + 1, r));
            time = ((first.d < second.d ? first.d : second.d) + 1) / 2;
        }
        out[k] = time;
    }
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int* eu = malloc(n * sizeof(int));
    int* ev = malloc(n * sizeof(int));
    for (int k = 0; k < n - 1; k++) scanf("%d %d", &eu[k], &ev[k]);
    int* posts = malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d", &posts[i]);
    int* ql = malloc(q * sizeof(int));
    int* qr = malloc(q * sizeof(int));
    int* out = malloc(q * sizeof(int));
    for (int k = 0; k < q; k++) scanf("%d %d", &ql[k], &qr[k]);
    meeting_times(n, eu, ev, m, posts, q, ql, qr, out);
    for (int k = 0; k < q; k++) printf("%d\n", out[k]);
    return 0;
}
