#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long best_shoot(int n, int m, const int* value, const int* u, const int* v) {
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
    int* blk = (int*)calloc(n + 1, sizeof(int));
    long long* sum = (long long*)calloc(n + 1, sizeof(long long));
    long long* one = (long long*)calloc(n + 1, sizeof(long long));
    long long* two = (long long*)calloc(n + 1, sizeof(long long));
    long long* down = (long long*)calloc(n + 1, sizeof(long long));
    for (int j = 1; j < seen; j++) {
        int x = order[j];
        blk[x] = low[x] >= tin[par[x]] ? x : blk[par[x]];
    }
    long long best = value[1];
    for (int j = seen - 1; j > 0; j--) {
        int x = order[j];
        int h = blk[x];
        long long go = down[x] > 0 ? down[x] - value[x] : 0;
        sum[h] += value[x];
        if (go > one[h]) { two[h] = one[h]; one[h] = go; }
        else if (go > two[h]) two[h] = go;
        if (h == x) {
            int p = par[x];
            long long whole = sum[h] + value[p];
            long long reach = whole + one[h];
            if (reach + two[h] > best) best = reach + two[h];
            if (down[p] > 0 && down[p] + reach - value[p] > best) best = down[p] + reach - value[p];
            if (reach > down[p]) down[p] = reach;
        }
    }
    return best;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* value = (int*)calloc(n + 1, sizeof(int));
    int* u = (int*)calloc(m + 1, sizeof(int));
    int* v = (int*)calloc(m + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &value[i]);
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    printf("%lld\n", best_shoot(n, m, value, u, v));
    return 0;
}
