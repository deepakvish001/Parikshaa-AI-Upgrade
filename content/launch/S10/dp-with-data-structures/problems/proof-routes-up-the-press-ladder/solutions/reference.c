#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* p[i] is the senior of worker i (p[1] = 0). offers[k] is {u, v, w}. Returns the best total. */
long long best_routes(int n, const int* p, int m, int offers[][3]) {
    int* size = (int*)calloc(n + 1, sizeof(int));
    int* enter = (int*)calloc(n + 1, sizeof(int));
    int* nxt = (int*)calloc(n + 1, sizeof(int));
    int* first = (int*)malloc((n + 1) * sizeof(int));
    int* after = (int*)malloc(m * sizeof(int));
    long long* tree = (long long*)calloc(n + 2, sizeof(long long));
    long long* below = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) {
        size[i] = 1;
        first[i] = -1;
    }
    for (int i = n; i > 1; i--) size[p[i]] += size[i];
    enter[1] = 1;
    nxt[1] = 2;
    for (int i = 2; i <= n; i++) {
        enter[i] = nxt[p[i]];
        nxt[p[i]] += size[i];
        nxt[i] = enter[i] + 1;
    }
    for (int k = 0; k < m; k++) {
        after[k] = first[offers[k][1]];
        first[offers[k][1]] = k;
    }
    long long total = 0;
    for (int v = n; v > 0; v--) {
        long long best = below[v];
        for (int k = first[v]; k >= 0; k = after[k]) {
            long long path = 0;
            for (int i = enter[offers[k][0]]; i > 0; i &= i - 1) path += tree[i];
            long long value = offers[k][2] + below[v] + path;
            if (value > best) best = value;
        }
        if (v > 1) {
            below[p[v]] += best;
            for (int i = enter[v]; i <= n; i += i & -i) tree[i] += below[v] - best;
            for (int i = enter[v] + size[v]; i <= n; i += i & -i) tree[i] += best - below[v];
        }
        total = best;
    }
    free(size);
    free(enter);
    free(nxt);
    free(first);
    free(after);
    free(tree);
    free(below);
    return total;
}

int main(void) {
    static int p[20005], offers[30005][3];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 2; i <= n; i++) scanf("%d", &p[i]);
    for (int k = 0; k < m; k++) scanf("%d %d %d", &offers[k][0], &offers[k][1], &offers[k][2]);
    printf("%lld\n", best_routes(n, p, m, offers));
    return 0;
}
