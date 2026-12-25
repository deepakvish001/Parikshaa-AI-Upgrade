#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* pipes[i] = {u, v}. Write the capped-able pipe numbers into good (increasing) and return how many. */
int cappable_pipes(int n, int m, int (*pipes)[2], int* good) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc(2 * m * sizeof(int));
    int* deg = (int*)calloc(n + 1, sizeof(int));
    for (int x = 0; x <= n; x++) head[x] = -1;
    for (int i = 0; i < 2 * m; i++) {
        int a = pipes[i / 2][i % 2];
        nxt[i] = head[a];
        head[a] = i;
        deg[a]++;
    }
    int* tin = (int*)calloc(n + 1, sizeof(int));
    int* low = (int*)calloc(n + 1, sizeof(int));
    int* part = (int*)calloc(n + 1, sizeof(int));
    int* size = (int*)calloc(n + 1, sizeof(int));
    int* stack = (int*)calloc(n + 1, sizeof(int));
    int* via = (int*)calloc(n + 1, sizeof(int));
    char* bridge = (char*)calloc(m, 1);
    int timer = 0, parts = 0;
    for (int root = 1; root <= n; root++) {
        if (tin[root] || !deg[root]) continue;
        parts++;
        long long total = 0;
        tin[root] = low[root] = ++timer;
        int top = 0;
        stack[0] = root;
        via[root] = -1;
        while (top >= 0) {
            int x = stack[top];
            int a = head[x];
            if (a >= 0) {
                head[x] = nxt[a];
                int y = pipes[a / 2][1 - a % 2], e = a / 2;
                if (e == via[x]) continue;
                if (tin[y]) {
                    if (tin[y] < low[x]) low[x] = tin[y];
                } else {
                    tin[y] = low[y] = ++timer;
                    via[y] = e;
                    stack[++top] = y;
                }
            } else {
                top--;
                part[x] = parts;
                total += deg[x];
                if (top >= 0) {
                    int p = stack[top];
                    if (low[x] < low[p]) low[p] = low[x];
                    bridge[via[x]] = low[x] > tin[p];
                }
            }
        }
        size[parts] = (int)(total / 2);
    }
    int odd = 0, k = 0;
    for (int x = 1; x <= n; x++) odd += deg[x] % 2;
    for (int i = 0; i < m; i++) {
        int u = pipes[i][0], v = pipes[i][1];
        int left = odd;
        if (u != v) left += (deg[u] % 2 ? -1 : 1) + (deg[v] % 2 ? -1 : 1);
        int joined;
        if (parts == 1) joined = !bridge[i] || deg[u] == 1 || deg[v] == 1;
        else joined = parts == 2 && size[part[u]] == 1;
        if (joined && left <= 2) good[k++] = i + 1;
    }
    free(head); free(nxt); free(deg); free(tin); free(low);
    free(part); free(size); free(stack); free(via); free(bridge);
    return k;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int (*pipes)[2] = malloc(m * sizeof(*pipes));
    for (int i = 0; i < m; i++) scanf("%d %d", &pipes[i][0], &pipes[i][1]);
    int* good = (int*)malloc(m * sizeof(int));
    int k = cappable_pipes(n, m, pipes, good);
    printf("%d\n", k);
    for (int i = 0; i < k; i++) printf("%d%c", good[i], i + 1 < k ? ' ' : '\n');
    free(pipes);
    free(good);
    return 0;
}
