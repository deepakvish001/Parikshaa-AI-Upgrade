#include <stdio.h>
#include <stdlib.h>
#include <string.h>

void beat_kinds(int n, int m, int q, const int* u, const int* v, const int* s, const int* t, int* out) {
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* nxt = (int*)calloc(2 * m + 1, sizeof(int));
    int* to = (int*)calloc(2 * m + 1, sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        int a = u[i];
        int b = v[i];
        to[2 * i] = b; nxt[2 * i] = head[a]; head[a] = 2 * i;
        to[2 * i + 1] = a; nxt[2 * i + 1] = head[b]; head[b] = 2 * i + 1;
    }
    int* tin = (int*)calloc(n + 1, sizeof(int));
    int* low = (int*)calloc(n + 1, sizeof(int));
    int* par = (int*)calloc(n + 1, sizeof(int));
    int* pe = (int*)calloc(n + 1, sizeof(int));
    int* it = (int*)calloc(n + 1, sizeof(int));
    int* stk = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)calloc(n + 1, sizeof(int));
    int seen = 1;
    int top = 1;
    order[0] = 1; stk[0] = 1; tin[1] = 1; low[1] = 1; pe[1] = -1; par[1] = 1; it[1] = head[1];
    while (top > 0) {
        int x = stk[top - 1];
        int e = it[x];
        if (e >= 0) {
            it[x] = nxt[e];
            int y = to[e];
            if (tin[y] == 0) {
                par[y] = x; pe[y] = e >> 1; it[y] = head[y];
                order[seen] = y; seen++;
                tin[y] = seen; low[y] = seen;
                stk[top] = y; top++;
            } else if ((e >> 1) != pe[x] && tin[y] < low[x]) low[x] = tin[y];
        } else {
            top--;
            if (top > 0 && low[x] < low[par[x]]) low[par[x]] = low[x];
        }
    }
    int* dep = (int*)calloc(n + 1, sizeof(int));
    int* blk = (int*)calloc(n + 1, sizeof(int));
    int* bad = (int*)calloc(n + 1, sizeof(int));
    int* odd = (int*)calloc(n + 1, sizeof(int));
    int* size = (int*)calloc(n + 1, sizeof(int));
    int* heavy = (int*)calloc(n + 1, sizeof(int));
    int* head_of = (int*)calloc(n + 1, sizeof(int));
    for (int j = 1; j < seen; j++) {
        int x = order[j];
        dep[x] = dep[par[x]] + 1;
        blk[x] = low[x] >= tin[par[x]] ? x : blk[par[x]];
    }
    for (int i = 0; i < m; i++) {
        int x = u[i];
        int y = v[i];
        if ((dep[x] + dep[y]) % 2 == 0) bad[blk[tin[x] > tin[y] ? x : y]] = 1;
    }
    for (int j = 1; j < seen; j++) {
        int x = order[j];
        odd[x] = odd[par[x]] + bad[blk[x]];
    }
    for (int j = seen - 1; j > 0; j--) {
        int x = order[j];
        int p = par[x];
        size[x]++;
        size[p] += size[x];
        if (heavy[p] == 0 || size[x] > size[heavy[p]]) heavy[p] = x;
    }
    for (int j = 0; j < seen; j++) {
        int x = order[j];
        head_of[x] = (j > 0 && heavy[par[x]] == x) ? head_of[par[x]] : x;
    }
    for (int i = 0; i < q; i++) {
        int x = s[i];
        int y = t[i];
        int marks = odd[x] + odd[y];
        int parity = (dep[x] + dep[y]) % 2;
        while (head_of[x] != head_of[y]) {
            if (tin[head_of[x]] < tin[head_of[y]]) y = par[head_of[y]];
            else x = par[head_of[x]];
        }
        int meet = tin[x] < tin[y] ? x : y;
        out[i] = marks > 2 * odd[meet] ? 2 : parity;
    }

}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int* u = (int*)calloc(m + 1, sizeof(int));
    int* v = (int*)calloc(m + 1, sizeof(int));
    int* s = (int*)calloc(q + 1, sizeof(int));
    int* t = (int*)calloc(q + 1, sizeof(int));
    int* out = (int*)calloc(q + 1, sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    for (int i = 0; i < q; i++) scanf("%d %d", &s[i], &t[i]);
    beat_kinds(n, m, q, u, v, s, t, out);
    for (int i = 0; i < q; i++) printf("%d\n", out[i]);
    return 0;
}
