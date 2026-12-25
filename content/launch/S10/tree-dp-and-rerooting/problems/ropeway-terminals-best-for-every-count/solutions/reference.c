#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long larger(long long x, long long y) { return x > y ? x : y; }

/* Track i joins u[i] and v[i]; a[i] for one end, b[i] for two. answer[k] must get the result for k = 0..n. */
void terminal_earnings(int n, const int* u, const int* v, const int* a, const int* b, long long* answer) {
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* next = (int*)calloc(2 * n, sizeof(int));
    int* to = (int*)calloc(2 * n, sizeof(int));
    int* id = (int*)calloc(2 * n, sizeof(int));
    int edges = 0;
    for (int i = 0; i < n - 1; i++) {
        to[++edges] = v[i];
        id[edges] = i;
        next[edges] = head[u[i]];
        head[u[i]] = edges;
        to[++edges] = u[i];
        id[edges] = i;
        next[edges] = head[v[i]];
        head[v[i]] = edges;
    }
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* edge = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)calloc(n, sizeof(int));
    order[0] = 1;
    for (int at = 0, size = 1; at < size; at++) {
        int x = order[at];
        for (int e = head[x]; e != 0; e = next[e])
            if (to[e] != parent[x]) {
                parent[to[e]] = x;
                edge[to[e]] = id[e];
                order[size++] = to[e];
            }
    }
    const long long none = -1000000000000000000LL;
    long long** off = (long long**)calloc(n + 1, sizeof(long long*));
    long long** on = (long long**)calloc(n + 1, sizeof(long long*));
    int* length = (int*)calloc(n + 1, sizeof(int));
    for (int x = 1; x <= n; x++) {
        off[x] = (long long*)malloc(2 * sizeof(long long));
        on[x] = (long long*)malloc(2 * sizeof(long long));
        off[x][0] = 0, off[x][1] = none;
        on[x][0] = none, on[x][1] = 0;
        length[x] = 2;
    }
    for (int at = n - 1; at >= 1; at--) {
        int c = order[at], p = parent[c];
        long long one = a[edge[c]], two = b[edge[c]];
        int m = length[c], h = length[p];
        long long* below_off = (long long*)malloc(m * sizeof(long long));
        long long* below_on = (long long*)malloc(m * sizeof(long long));
        for (int j = 0; j < m; j++) {
            below_off[j] = larger(off[c][j], on[c][j] + one);
            below_on[j] = larger(off[c][j] + one, on[c][j] + two);
        }
        long long* new_off = (long long*)malloc((h + m - 1) * sizeof(long long));
        long long* new_on = (long long*)malloc((h + m - 1) * sizeof(long long));
        for (int k = 0; k < h + m - 1; k++) new_off[k] = new_on[k] = none;
        for (int i = 0; i < h; i++)
            for (int j = 0; j < m; j++) {
                new_off[i + j] = larger(new_off[i + j], off[p][i] + below_off[j]);
                new_on[i + j] = larger(new_on[i + j], on[p][i] + below_on[j]);
            }
        free(off[p]);
        free(on[p]);
        free(off[c]);
        free(on[c]);
        free(below_off);
        free(below_on);
        off[p] = new_off, on[p] = new_on;
        length[p] = h + m - 1;
    }
    for (int k = 0; k <= n; k++) answer[k] = larger(off[1][k], on[1][k]);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* u = (int*)calloc(n, sizeof(int));
    int* v = (int*)calloc(n, sizeof(int));
    int* a = (int*)calloc(n, sizeof(int));
    int* b = (int*)calloc(n, sizeof(int));
    long long* answer = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < n - 1; i++) scanf("%d %d %d %d", &u[i], &v[i], &a[i], &b[i]);
    terminal_earnings(n, u, v, a, b, answer);
    for (int k = 0; k <= n; k++) printf("%lld%c", answer[k], k == n ? '\n' : ' ');
    return 0;
}
