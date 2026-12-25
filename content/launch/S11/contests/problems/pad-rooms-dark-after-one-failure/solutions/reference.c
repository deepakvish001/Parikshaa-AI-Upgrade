#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Write the count of room v into counts[v - 1]. */
void dark_rooms(int n, int k, const int* generators, int m, int (*lines)[2], int* counts) {
    int total = 2 * (k + m);
    int* head = malloc((n + 1) * sizeof(int));
    int* next = malloc(total * sizeof(int));
    int* to = malloc(total * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    int count = 0;
    for (int i = 0; i < k + m; i++) {
        int a = i < k ? 0 : lines[i - k][0];
        int b = i < k ? generators[i] : lines[i - k][1];
        to[count] = b;
        next[count] = head[a];
        head[a] = count++;
        to[count] = a;
        next[count] = head[b];
        head[b] = count++;
    }
    int* entry = calloc(n + 1, sizeof(int));
    int* low = calloc(n + 1, sizeof(int));
    int* size = malloc((n + 1) * sizeof(int));
    int* lost = calloc(n + 1, sizeof(int));
    int* stack = calloc(n + 1, sizeof(int));
    for (int i = 0; i <= n; i++) size[i] = 1;
    entry[0] = low[0] = 1;
    int clock = 1, top = 0;
    while (top >= 0) {
        int u = stack[top];
        if (head[u] >= 0) {
            int v = to[head[u]];
            head[u] = next[head[u]];
            if (!entry[v]) {
                entry[v] = low[v] = ++clock;
                stack[++top] = v;
            } else if (entry[v] < low[u]) {
                low[u] = entry[v];
            }
        } else {
            top--;
            if (top < 0) break;
            int p = stack[top];
            if (low[u] < low[p]) low[p] = low[u];
            size[p] += size[u];
            if (low[u] >= entry[p]) lost[p] += size[u];
        }
    }
    for (int v = 1; v <= n; v++) counts[v - 1] = lost[v];
}

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    int* generators = malloc(k * sizeof(int));
    for (int i = 0; i < k; i++) scanf("%d", &generators[i]);
    int (*lines)[2] = malloc((m + 1) * sizeof *lines);
    for (int i = 0; i < m; i++) scanf("%d %d", &lines[i][0], &lines[i][1]);
    int* counts = malloc(n * sizeof(int));
    dark_rooms(n, k, generators, m, lines, counts);
    for (int i = 0; i < n; i++) printf("%d ", counts[i]);
    printf("\n");
    return 0;
}
