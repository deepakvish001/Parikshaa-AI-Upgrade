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
/* Road i goes from from[i] to to[i]. Returns the number of phones and writes the total cost. */
int warning_plan(int n, int m, const int* cost, const int* radio, const int* from, const int* to, long long* total_cost) {
    int* comp = (int*)malloc((n + 1) * sizeof(int));
    int total_groups = make_groups(n, m, from, to, comp);
    char* fed = (char*)calloc(total_groups, 1);
    char* heard = (char*)calloc(total_groups, 1);
    int* cheap = (int*)malloc(total_groups * sizeof(int));
    for (int c = 0; c < total_groups; c++) cheap[c] = 1000000000;
    for (int i = 0; i < m; i++)
        if (comp[from[i]] != comp[to[i]]) fed[comp[to[i]]] = 1;
    for (int x = 1; x <= n; x++) {
        int c = comp[x];
        if (cost[x] < cheap[c]) cheap[c] = cost[x];
        if (radio[x]) heard[c] = 1;
    }
    int phones = 0;
    long long total = 0;
    for (int c = 0; c < total_groups; c++)
        if (!fed[c] && !heard[c]) phones++, total += cheap[c];
    free(comp), free(fed), free(heard), free(cheap);
    *total_cost = total;
    return phones;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* cost = (int*)malloc((n + 1) * sizeof(int));
    int* radio = (int*)malloc((n + 1) * sizeof(int));
    int* from = (int*)malloc((m + 1) * sizeof(int));
    int* to = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &cost[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &radio[i]);
    for (int i = 0; i < m; i++) scanf("%d %d", &from[i], &to[i]);
    long long total;
    int phones = warning_plan(n, m, cost, radio, from, to, &total);
    printf("%d %lld\n", phones, total);
    return 0;
}
