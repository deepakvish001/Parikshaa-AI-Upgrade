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
static int largest_circle(int n, const int* from, const int* to, int day) {
    int* comp = (int*)malloc((n + 1) * sizeof(int));
    int total = make_groups(n, day, from, to, comp);
    int* size = (int*)calloc(total, sizeof(int));
    int best = 0;
    for (int x = 1; x <= n; x++)
        if (++size[comp[x]] > best) best = size[comp[x]];
    free(comp), free(size);
    return best;
}

/* Track i (from from[i] to to[i]) opens on day i + 1. Returns the day, or -1. */
int first_day(int n, int m, int k, const int* from, const int* to) {
    int low = 1, high = m + 1;
    while (low < high) {
        int mid = (low + high) / 2;
        if (largest_circle(n, from, to, mid) >= k)
            high = mid;
        else
            low = mid + 1;
    }
    return low <= m ? low : -1;
}

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    int* from = (int*)malloc((m + 1) * sizeof(int));
    int* to = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &from[i], &to[i]);
    printf("%d\n", first_day(n, m, k, from, to));
    return 0;
}
