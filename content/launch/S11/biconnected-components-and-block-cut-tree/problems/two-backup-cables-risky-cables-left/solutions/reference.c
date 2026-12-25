#include <stdio.h>
#include <stdlib.h>
#include <string.h>

void still_risky(int n, int m, int q, const int* u, const int* v, const int* plans, int* out) {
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
    int* br = (int*)calloc(n + 1, sizeof(int));
    int* size = (int*)calloc(n + 1, sizeof(int));
    int* heavy = (int*)calloc(n + 1, sizeof(int));
    int* head_of = (int*)calloc(n + 1, sizeof(int));
    int all = 0;
    for (int j = 1; j < seen; j++) {
        int x = order[j];
        int cut = low[x] > tin[par[x]] ? 1 : 0;
        all += cut;
        br[x] = br[par[x]] + cut;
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
        int ends0 = plans[4 * i];
        int ends1 = plans[4 * i + 1];
        int ends2 = plans[4 * i + 2];
        int ends3 = plans[4 * i + 3];
        int d0 = 0;
        int d1 = 0;
        int d2 = 0;
        int d3 = 0;
        int d4 = 0;
        int d5 = 0;
        for (int t = 0; t < 6; t++) {
            int x = t == 0 ? ends0 : t == 1 ? ends2 : t == 2 ? ends0 : t == 3 ? ends1 : t == 4 ? ends0 : ends1;
            int y = t == 0 ? ends1 : t == 1 ? ends3 : t == 2 ? ends2 : t == 3 ? ends3 : t == 4 ? ends3 : ends2;
            int sx = br[x] + br[y];
            while (head_of[x] != head_of[y]) {
                if (tin[head_of[x]] < tin[head_of[y]]) y = par[head_of[y]];
                else x = par[head_of[x]];
            }
            int d = sx - 2 * br[tin[x] < tin[y] ? x : y];
            if (t == 0) d0 = d;
            else if (t == 1) d1 = d;
            else if (t == 2) d2 = d;
            else if (t == 3) d3 = d;
            else if (t == 4) d4 = d;
            else d5 = d;
        }
        int one = d2 + d3;
        int other = d4 + d5;
        int common = (d0 + d1 - (one < other ? one : other)) / 2;
        if (common < 0) common = 0;
        out[i] = all - d0 - d1 + common;
    }

}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int* u = (int*)calloc(m + 1, sizeof(int));
    int* v = (int*)calloc(m + 1, sizeof(int));
    int* plans = (int*)calloc(4 * q + 1, sizeof(int));
    int* out = (int*)calloc(q + 1, sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    for (int i = 0; i < 4 * q; i++) scanf("%d", &plans[i]);
    still_risky(n, m, q, u, v, plans, out);
    for (int i = 0; i < q; i++) printf("%d\n", out[i]);
    return 0;
}
