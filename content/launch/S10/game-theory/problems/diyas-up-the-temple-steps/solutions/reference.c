#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* p[v] is the parent of stone v (v >= 2); a[1..n] are the diyas. Return the number of winning moves. */
int count_winning_moves(int n, int d, const int* p, const int* a) {
    int* depth = (int*)calloc(n + 1, sizeof(int));
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* nxt = (int*)calloc(n + 1, sizeof(int));
    int* path = (int*)calloc(n + 1, sizeof(int));
    int* stack = (int*)calloc(n + 1, sizeof(int));
    int total = 0, size = 0, cnt = 0;
    for (int v = 2; v <= n; v++) {
        nxt[v] = head[p[v]];
        head[p[v]] = v;
        depth[v] = depth[p[v]] + 1;
        if (depth[v] / d % 2 == 1) total ^= a[v];
    }
    if (total != 0) stack[size++] = 1;
    while (size > 0) {
        int v = stack[--size];
        path[depth[v]] = v;
        for (int c = head[v]; c; c = nxt[c]) stack[size++] = c;
        if (depth[v] / d % 2 == 1) {
            cnt += (a[v] ^ total) < a[v];
        } else if (depth[v] >= d) {
            int u = path[depth[v] - d];
            int need = (a[u] ^ total) - a[u];
            cnt += need > 0 && need <= a[v];
        }
    }
    free(depth);
    free(head);
    free(nxt);
    free(path);
    free(stack);
    return cnt;
}

int main(void) {
    int n, d;
    if (scanf("%d %d", &n, &d) != 2) return 0;
    int* p = (int*)calloc(n + 1, sizeof(int));
    int* a = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &p[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &a[i]);
    printf("%d\n", count_winning_moves(n, d, p, a));
    free(p);
    free(a);
    return 0;
}
