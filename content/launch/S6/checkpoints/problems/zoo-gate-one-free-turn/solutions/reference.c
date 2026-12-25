#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* u[i] to v[i] is one way and costs w[i] to turn. Returns the entrance and writes the cost. */
int best_gate(int n, const int* u, const int* v, const int* w, long long* cost) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc(2 * n * sizeof(int));
    int* to = (int*)malloc(2 * n * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < 2 * (n - 1); i++) {
        int from = i % 2 ? v[i / 2] : u[i / 2];
        to[i] = i % 2 ? u[i / 2] : v[i / 2];
        nxt[i] = head[from];
        head[from] = i;
    }
    int* par = (int*)calloc(n + 1, sizeof(int));
    int* pw = (int*)calloc(n + 1, sizeof(int));
    int* up = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)calloc(n, sizeof(int));
    order[0] = 1;
    int size = 1;
    for (int i = 0; i < size; i++) {
        int x = order[i];
        for (int e = head[x]; e >= 0; e = nxt[e]) {
            int y = to[e];
            if (y == par[x]) continue;
            par[y] = x;
            pw[y] = w[e / 2];
            up[y] = e % 2;
            order[size++] = y;
        }
    }
    long long* total = (long long*)calloc(n + 1, sizeof(long long));
    int* sub = (int*)calloc(n + 1, sizeof(int));
    int* first = (int*)calloc(n + 1, sizeof(int));
    int* second = (int*)calloc(n + 1, sizeof(int));
    int* down = (int*)calloc(n + 1, sizeof(int));
    int* side = (int*)calloc(n + 1, sizeof(int));
    for (int x = 2; x <= n; x++)
        if (up[x]) {
            total[1] += pw[x];
            sub[x] = pw[x];
        }
    for (int i = n - 1; i > 0; i--) {
        int x = order[i], p = par[x];
        if (first[x] > sub[x]) sub[x] = first[x];
        if (sub[x] > first[p]) {
            second[p] = first[p];
            first[p] = sub[x];
        } else if (sub[x] > second[p]) {
            second[p] = sub[x];
        }
    }
    for (int i = 1; i < n; i++) {
        int x = order[i], p = par[x];
        if (up[x]) {
            total[x] = total[p] - pw[x];
            down[x] = down[p];
        } else {
            total[x] = total[p] + pw[x];
            down[x] = pw[x] > down[p] ? pw[x] : down[p];
        }
        int other = sub[x] == first[p] ? second[p] : first[p];
        side[x] = other > side[p] ? other : side[p];
    }
    int best = 0;
    for (int x = 1; x <= n; x++) {
        int top = down[x];
        if (side[x] > top) top = side[x];
        if (first[x] > top) top = first[x];
        if (best == 0 || total[x] - top < *cost) {
            best = x;
            *cost = total[x] - top;
        }
    }
    free(head); free(nxt); free(to); free(par); free(pw); free(up); free(order);
    free(total); free(sub); free(first); free(second); free(down); free(side);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* u = (int*)malloc(n * sizeof(int));
    int* v = (int*)malloc(n * sizeof(int));
    int* w = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n - 1; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    long long cost;
    int gate = best_gate(n, u, v, w, &cost);
    printf("%d %lld\n", gate, cost);
    return 0;
}
