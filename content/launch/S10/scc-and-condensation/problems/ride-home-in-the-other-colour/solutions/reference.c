#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Tarjan without recursion. A road between two groups goes from the larger number to the smaller. */
static int make_groups(int n, int m, const int* from, const int* to, int* comp) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc((m + 1) * sizeof(int));
    int* seen = (int*)calloc(n + 1, sizeof(int));
    int* low = (int*)calloc(n + 1, sizeof(int));
    int* work = (int*)malloc((n + 1) * sizeof(int));
    int* held = (int*)malloc((n + 1) * sizeof(int));
    for (int v = 0; v <= n; v++) head[v] = -1, comp[v] = -1;
    for (int i = 0; i < m; i++) next[i] = head[from[i]], head[from[i]] = i;
    int timer = 0, total = 0, depth = 0, size = 0;
    for (int start = 1; start <= n; start++) {
        if (seen[start]) continue;
        seen[start] = low[start] = ++timer;
        held[size++] = start;
        work[depth++] = start;
        while (depth > 0) {
            int u = work[depth - 1];
            if (head[u] >= 0) {
                int v = to[head[u]];
                head[u] = next[head[u]];
                if (!seen[v]) {
                    seen[v] = low[v] = ++timer;
                    held[size++] = v;
                    work[depth++] = v;
                } else if (comp[v] < 0 && seen[v] < low[u]) {
                    low[u] = seen[v];
                }
            } else {
                depth--;
                if (depth > 0 && low[u] < low[work[depth - 1]]) low[work[depth - 1]] = low[u];
                if (low[u] == seen[u]) {
                    int x;
                    do {
                        x = held[--size];
                        comp[x] = total;
                    } while (x != u);
                    total++;
                }
            }
        }
    }
    free(head), free(next), free(seen), free(low), free(work), free(held);
    return total;
}
/* Ropeway i goes from from[i] to to[i]. Returns the number of lucky villages. */
int odd_homes(int n, int m, const int* from, const int* to) {
    int* comp = (int*)malloc((n + 1) * sizeof(int));
    int total = make_groups(n, m, from, to, comp);
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc((m + 1) * sizeof(int));
    int* colour = (int*)malloc((n + 1) * sizeof(int));
    int* todo = (int*)malloc((n + 1) * sizeof(int));
    int* size = (int*)calloc(total, sizeof(int));
    char* lucky = (char*)calloc(total, 1);
    for (int v = 0; v <= n; v++) head[v] = -1, colour[v] = -1;
    for (int i = 0; i < m; i++) next[i] = head[from[i]], head[from[i]] = i;
    for (int start = 1; start <= n; start++) {
        size[comp[start]]++;
        if (colour[start] >= 0) continue;
        colour[start] = 0;
        int depth = 0;
        todo[depth++] = start;
        while (depth > 0) {
            int u = todo[--depth];
            for (int e = head[u]; e >= 0; e = next[e]) {
                int v = to[e];
                if (comp[v] == comp[u] && colour[v] < 0) {
                    colour[v] = 1 - colour[u];
                    todo[depth++] = v;
                }
            }
        }
    }
    for (int i = 0; i < m; i++)
        if (comp[from[i]] == comp[to[i]] && colour[from[i]] == colour[to[i]]) lucky[comp[from[i]]] = 1;
    int answer = 0;
    for (int c = 0; c < total; c++)
        if (lucky[c]) answer += size[c];
    free(comp), free(head), free(next), free(colour), free(todo), free(size), free(lucky);
    return answer;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* from = (int*)malloc((m + 1) * sizeof(int));
    int* to = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &from[i], &to[i]);
    printf("%d\n", odd_homes(n, m, from, to));
    return 0;
}
