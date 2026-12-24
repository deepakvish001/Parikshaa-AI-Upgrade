#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int has_paying_loop(int n, int m, const int* u, const int* v, const int* w) {
    long long* low = (long long*)calloc(n + 1, sizeof(long long));
    int changed = 1;
    for (int round = 0; round < n && changed; round++) {
        changed = 0;
        for (int i = 0; i < m; i++) {
            if (low[u[i]] + w[i] < low[v[i]]) {
                low[v[i]] = low[u[i]] + w[i];
                changed = 1;
            }
        }
    }
    free(low);
    return changed;
}

int main(void) {
    static int u[2000], v[2000], w[2000];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    printf("%s\n", has_paying_loop(n, m, u, v, w) ? "YES" : "NO");
    return 0;
}
