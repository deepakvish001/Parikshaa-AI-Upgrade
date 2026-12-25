#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* road i joins u[i] and v[i]. Returns the smallest risk and writes the number of pairs. */
long long best_road(int n, int m, const int* u, const int* v, long long* pairs) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* it = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc(2 * m * sizeof(int));
    int* to = (int*)malloc(2 * m * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        to[2 * i] = v[i];
        nxt[2 * i] = head[u[i]];
        head[u[i]] = 2 * i;
        to[2 * i + 1] = u[i];
        nxt[2 * i + 1] = head[v[i]];
        head[v[i]] = 2 * i + 1;
    }
    int* tin = (int*)calloc(n + 1, sizeof(int));
    int* low = (int*)calloc(n + 1, sizeof(int));
    int* size = (int*)calloc(n + 1, sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* used = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)calloc(n + 1, sizeof(int));
    int* st = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i <= n; i++) {
        it[i] = head[i];
        size[i] = 1;
        used[i] = -1;
    }
    int found = 1, top = 1;
    order[0] = 1;
    st[0] = 1;
    tin[1] = low[1] = 1;
    while (top > 0) {
        int a = st[top - 1];
        int e = it[a];
        if (e >= 0) {
            it[a] = nxt[e];
            if (e / 2 == used[a]) continue;
            int b = to[e];
            if (tin[b]) {
                if (tin[b] < low[a]) low[a] = tin[b];
            } else {
                order[found++] = b;
                tin[b] = low[b] = found;
                parent[b] = a;
                used[b] = e / 2;
                st[top++] = b;
            }
        } else {
            top--;
            int p = parent[a];
            if (p) {
                size[p] += size[a];
                if (low[a] < low[p]) low[p] = low[a];
            }
        }
    }
    long long* down = (long long*)calloc(n + 1, sizeof(long long));
    long long* ends = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i <= n; i++) ends[i] = 1;
    long long total = 0, best = -1, ways = 0;
    for (int i = n - 1; i > 0; i--) {
        int a = order[i], p = parent[a];
        long long weight = low[a] > tin[p] ? (long long)size[a] * (n - size[a]) : 0;
        total += weight;
        long long length = down[a] + weight;
        long long through = down[p] + length;
        if (through > best) {
            best = through;
            ways = ends[p] * ends[a];
        } else if (through == best) {
            ways += ends[p] * ends[a];
        }
        if (length > down[p]) {
            down[p] = length;
            ends[p] = ends[a];
        } else if (length == down[p]) {
            ends[p] += ends[a];
        }
    }
    *pairs = ways;
    free(head); free(it); free(nxt); free(to); free(tin); free(low); free(size);
    free(parent); free(used); free(order); free(st); free(down); free(ends);
    return total - best;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = (int*)malloc(m * sizeof(int));
    int* v = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    long long pairs;
    long long risk = best_road(n, m, u, v, &pairs);
    printf("%lld %lld\n", risk, pairs);
    free(u); free(v);
    return 0;
}
