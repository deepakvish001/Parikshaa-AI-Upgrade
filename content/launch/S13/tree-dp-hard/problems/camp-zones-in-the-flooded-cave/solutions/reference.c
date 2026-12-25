#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define P 1009
#define LEVELS 16
#define MOST 50001
static int jump[LEVELS][MOST], mul[LEVELS][MOST], add[LEVELS][MOST], low[LEVELS][MOST];
static int size[MOST], place[MOST], room[MOST], depth[MOST], inv[P], prod[MOST], zeros[MOST], plus[MOST];
static int now[MOST], gone[MOST], wet[MOST], points[2 * MOST];

static int by_place(const void* a, const void* b) { return *(const int*)a - *(const int*)b; }

/* the lowest common place, x < y */
static int meet(int x, int y) {
    int j = 31 - __builtin_clz(y - x);
    int a = low[j][x + 1], b = low[j][y + 1 - (1 << j)];
    return a < b ? a : b;
}
/* up[i] for i = 2..n. Forecast i floods the caverns names[from[i]], ..., names[from[i + 1] - 1]. Fill answers[0..q-1]. */
void camp_zones(int n, const int* up, int q, const int* from, const int* names, int* answers) {
    int *par = jump[0], *rest = mul[0];
    for (int v = 1; v <= n; v++) size[v] = 1;
    for (int v = n; v > 1; v--) size[up[v]] += size[v];
    /* Every cavern gets its place in a depth-first order; par and depth use places. */
    room[1] = 1;
    for (int v = 2; v <= n; v++) {
        int x = place[v] = room[up[v]];
        room[up[v]] += size[v];
        room[v] = x + 1;
        par[x] = place[up[v]];
        depth[x] = depth[par[x]] + 1;
    }
    inv[0] = inv[1] = 1;
    for (int i = 2; i < P; i++) inv[i] = (P - P / i) * inv[P % i] % P;
    for (int x = 0; x < n; x++) prod[x] = 1;
    for (int x = n - 1; x > 0; x--) {
        plus[x] = zeros[x] ? 1 : (prod[x] + 1) % P;
        if (plus[x]) prod[par[x]] = prod[par[x]] * plus[x] % P;
        else zeros[par[x]]++;
    }
    for (int x = 1; x < n; x++) {
        int left = zeros[par[x]] - (plus[x] == 0);
        rest[x] = left ? 0 : prod[par[x]] * inv[plus[x]] % P;
    }
    for (int x = 0; x < n; x++) {
        add[0][x] = rest[x];
        low[0][x] = par[x];
    }
    for (int j = 0; j + 1 < LEVELS; j++) {
        for (int x = 0; x < n; x++) {
            int t = jump[j][x], y = x + (1 << j);
            jump[j + 1][x] = jump[j][t];
            mul[j + 1][x] = mul[j][t] * mul[j][x] % P;
            add[j + 1][x] = (mul[j][t] * add[j][x] + add[j][t]) % P;
            low[j + 1][x] = y < n && low[j][y] < low[j][x] ? low[j][y] : low[j][x];
        }
    }
    for (int i = 0; i < q; i++) {
        int k = 0, m = 0, f = 0;
        for (int j = from[i]; j < from[i + 1]; j++) {
            points[k++] = place[names[j]];
            wet[place[names[j]]] = 1;
        }
        qsort(points, k, sizeof(int), by_place);
        for (int j = 0; j + 1 < k; j++) points[k + j] = meet(points[j], points[j + 1]);
        points[2 * k - 1] = 0;
        qsort(points, 2 * k, sizeof(int), by_place);
        for (int j = 0; j < 2 * k; j++)
            if (m == 0 || points[m - 1] != points[j]) points[m++] = points[j];
        for (int j = 0; j < m; j++) {
            now[points[j]] = prod[points[j]];
            gone[points[j]] = zeros[points[j]];
        }
        for (int s = m - 1; s >= 0; s--) {
            int x = points[s];
            f = wet[x] || gone[x] ? 0 : now[x];
            if (s == 0) break;
            int top = meet(points[s - 1], x);
            for (int d = depth[x] - depth[top] - 1, j = 0; d; d >>= 1, j++) {
                if (d & 1) {
                    f = (mul[j][x] * f + add[j][x]) % P;
                    x = jump[j][x];
                }
            }
            if (plus[x] == 0) gone[top]--;
            now[top] = now[top] * inv[plus[x]] % P * (f + 1) % P;
        }
        answers[i] = f;
        for (int j = from[i]; j < from[i + 1]; j++) wet[place[names[j]]] = 0;
    }
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* up = (int*)calloc(n + 1, sizeof(int));
    int* from = (int*)calloc(q + 1, sizeof(int));
    int* names = (int*)calloc(60001, sizeof(int));
    int* answers = (int*)calloc(q, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &up[i]);
    for (int i = 0; i < q; i++) {
        int k;
        scanf("%d", &k);
        from[i + 1] = from[i] + k;
        for (int j = from[i]; j < from[i + 1]; j++) scanf("%d", &names[j]);
    }
    camp_zones(n, up, q, from, names, answers);
    for (int i = 0; i < q; i++) printf("%d\n", answers[i]);
    free(up);
    free(from);
    free(names);
    free(answers);
    return 0;
}
