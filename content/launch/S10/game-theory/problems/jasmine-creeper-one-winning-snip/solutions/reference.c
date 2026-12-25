#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* p[v] is the parent of joint v (v >= 2). Return the count and write the smallest winning joint. */
int winning_snips(int n, const int* p, int* smallest) {
    int* g = (int*)calloc(n + 1, sizeof(int));
    int* want = (int*)malloc((n + 1) * sizeof(int));
    for (int v = 0; v <= n; v++) want[v] = -1;
    for (int v = n; v >= 2; v--) g[p[v]] ^= g[v] + 1;
    want[1] = g[1] ? 0 : -1;
    int cnt = 0, first = 0;
    for (int v = 2; v <= n; v++) {
        int u = p[v];
        if (want[u] < 0) continue;
        int branch = g[u] ^ (g[v] + 1) ^ want[u];
        if (branch == 0) {
            cnt++;
            if (!first) first = v;
        }
        want[v] = branch - 1;
    }
    free(g);
    free(want);
    *smallest = first;
    return cnt;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* p = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &p[i]);
    int first;
    int cnt = winning_snips(n, p, &first);
    printf("%d %d\n", cnt, first);
    free(p);
    return 0;
}
