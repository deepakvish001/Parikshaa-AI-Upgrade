#include <stdio.h>

/* p_i < i: one loop in index order, no recursion. Arrays are global, so they live outside the stack. */
static int par[100001], depth[100001];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 2; i <= n; i++) scanf("%d", &par[i]);
    depth[1] = 0;
    for (int i = 2; i <= n; i++) depth[i] = depth[par[i]] + 1;
    for (int i = 1; i <= n; i++) printf("%d%c", depth[i], i == n ? '\n' : ' ');
    return 0;
}
