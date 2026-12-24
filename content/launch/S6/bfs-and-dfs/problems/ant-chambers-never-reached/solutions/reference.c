#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the chambers the ant cannot reach into rest, in increasing order, and returns how many. */
int unreached_chambers(int n, int m, const int* u, const int* v, int s, int* rest) {
    int* head = malloc((n + 1) * sizeof(int));
    int* nxt = malloc((2 * m + 1) * sizeof(int));
    int* to = malloc((2 * m + 1) * sizeof(int));
    int* seen = calloc(n + 1, sizeof(int));
    int* todo = malloc((n + 1) * sizeof(int));
    int e = 0, top = 0, found = 0;
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        to[e] = v[i]; nxt[e] = head[u[i]]; head[u[i]] = e++;
        to[e] = u[i]; nxt[e] = head[v[i]]; head[v[i]] = e++;
    }
    seen[s] = 1;
    todo[top++] = s;
    while (top > 0) {
        int x = todo[--top];
        for (int k = head[x]; k >= 0; k = nxt[k])
            if (!seen[to[k]]) {
                seen[to[k]] = 1;
                todo[top++] = to[k];
            }
    }
    for (int c = 1; c <= n; c++)
        if (!seen[c]) rest[found++] = c;
    free(head); free(nxt); free(to); free(seen); free(todo);
    return found;
}

int main(void) {
    int n, m, s;
    if (scanf("%d %d %d", &n, &m, &s) != 3) return 0;
    int* u = malloc((m + 1) * sizeof(int));
    int* v = malloc((m + 1) * sizeof(int));
    int* rest = malloc((n + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    int found = unreached_chambers(n, m, u, v, s, rest);
    printf("%d\n", found);
    for (int i = 0; i < found; i++) printf("%d%c", rest[i], i + 1 < found ? ' ' : '\n');
    free(u); free(v); free(rest);
    return 0;
}
