#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *placed_at, *first_at, *second_at;

static void receive_part(int node, int count, int depth, int R) {
    if (depth == R) {
        placed_at[node] += count + 1;
        return;
    }
    placed_at[node] += count;
    if (depth + 1 > first_at[node]) {
        second_at[node] = first_at[node];
        first_at[node] = depth + 1;
    } else if (depth + 1 > second_at[node]) {
        second_at[node] = depth + 1;
    }
}

/* links[2i] and links[2i + 1] are the ends of link i. Write the n answers to out. */
void repeater_counts(int n, int R, const int* links, int* out) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* to = (int*)malloc(2 * n * sizeof(int));
    int* after = (int*)malloc(2 * n * sizeof(int));
    int edges = 0;
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < 2 * (n - 1); i++) {
        int from = links[i];
        to[edges] = links[i ^ 1];
        after[edges] = head[from];
        head[from] = edges++;
    }
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    order[0] = 1;
    for (int i = 0, size = 1; i < n; i++) {
        int u = order[i];
        for (int e = head[u]; e >= 0; e = after[e])
            if (to[e] != parent[u]) {
                parent[to[e]] = u;
                order[size++] = to[e];
            }
    }
    placed_at = (int*)calloc(n + 1, sizeof(int));
    first_at = (int*)calloc(n + 1, sizeof(int));
    second_at = (int*)calloc(n + 1, sizeof(int));
    for (int i = n - 1; i > 0; i--) {
        int u = order[i];
        receive_part(parent[u], placed_at[u], first_at[u], R);
    }
    for (int i = 0; i < n; i++) {
        int u = order[i];
        for (int e = head[u]; e >= 0; e = after[e]) {
            int child = to[e];
            if (child == parent[u]) continue;
            int own = first_at[child];
            int gave = placed_at[child] + (own == R ? 1 : 0);
            int share = own == R ? 0 : own + 1;
            int rest = share == first_at[u] ? second_at[u] : first_at[u];
            receive_part(child, placed_at[u] - gave, rest, R);
        }
    }
    for (int i = 1; i <= n; i++) out[i - 1] = placed_at[i];
    free(head);
    free(to);
    free(after);
    free(parent);
    free(order);
    free(placed_at);
    free(first_at);
    free(second_at);
}

int main(void) {
    int n, R;
    if (scanf("%d %d", &n, &R) != 2) return 0;
    int* links = (int*)malloc(2 * n * sizeof(int));
    for (int i = 0; i < 2 * (n - 1); i++) scanf("%d", &links[i]);
    int* out = (int*)malloc(n * sizeof(int));
    repeater_counts(n, R, links, out);
    for (int i = 0; i < n; i++) printf("%d%c", out[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
