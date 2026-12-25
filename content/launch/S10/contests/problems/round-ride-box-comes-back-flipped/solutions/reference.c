#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Lane i is (u[i], v[i], r[i]). Write n characters '0' or '1' and a final 0 into answer. */
void flip_junctions(int n, int m, const int* u, const int* v, const int* r, char* answer) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc((m + 1) * sizeof(int));
    int* num = (int*)calloc(n + 1, sizeof(int));
    int* low = (int*)calloc(n + 1, sizeof(int));
    int* comp = (int*)calloc(n + 1, sizeof(int));
    int* mark = (int*)calloc(n + 1, sizeof(int));
    int* stack = (int*)malloc((n + 1) * sizeof(int));
    int* call = (int*)malloc((n + 1) * sizeof(int));
    char* flips = (char*)calloc(n + 1, 1);
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int e = 0; e < m; e++) {
        nxt[e] = head[u[e]];
        head[u[e]] = e;
    }
    int timer = 0, groups = 0, top = 0, depth = 0;
    for (int start = 1; start <= n; start++) {
        if (num[start]) continue;
        num[start] = low[start] = ++timer;
        stack[top++] = start;
        call[depth++] = start;
        while (depth > 0) {
            int at = call[depth - 1];
            int e = head[at];
            if (e != -1) {
                head[at] = nxt[e];
                int to = v[e];
                if (!num[to]) {
                    num[to] = low[to] = ++timer;
                    mark[to] = mark[at] ^ r[e];
                    stack[top++] = to;
                    call[depth++] = to;
                } else if (!comp[to] && num[to] < low[at]) {
                    low[at] = num[to];
                }
            } else {
                depth--;
                if (depth > 0 && low[at] < low[call[depth - 1]]) low[call[depth - 1]] = low[at];
                if (low[at] == num[at]) {
                    groups++;
                    while (1) {
                        int x = stack[--top];
                        comp[x] = groups;
                        if (x == at) break;
                    }
                }
            }
        }
    }
    for (int e = 0; e < m; e++)
        if (comp[u[e]] == comp[v[e]] && (mark[u[e]] ^ r[e]) != mark[v[e]]) flips[comp[u[e]]] = 1;
    for (int x = 1; x <= n; x++) answer[x - 1] = flips[comp[x]] ? '1' : '0';
    answer[n] = 0;
    free(head);
    free(nxt);
    free(num);
    free(low);
    free(comp);
    free(mark);
    free(stack);
    free(call);
    free(flips);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    int* r = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &r[i]);
    char* answer = (char*)malloc(n + 1);
    flip_junctions(n, m, u, v, r, answer);
    printf("%s\n", answer);
    free(u);
    free(v);
    free(r);
    free(answer);
    return 0;
}
