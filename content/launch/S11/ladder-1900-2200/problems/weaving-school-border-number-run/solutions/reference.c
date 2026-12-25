#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int* len_at;
static char* seen;
static int best;

static void add_number(int x) {
    if (seen[x]) return;
    seen[x] = 1;
    int left = len_at[x - 1], right = len_at[x + 1], joined = left + right + 1;
    len_at[x] = len_at[x - left] = len_at[x + right] = joined;
    if (joined > best) best = joined;
}

/* parent[i] and design[i] are for weaver i, 1..n. Writes the n answers into answer[0..n-1]. */
void longest_runs(int n, const int* parent, const int* design, int* answer) {
    int* size = malloc((n + 1) * sizeof(int));
    int* heavy = calloc(n + 1, sizeof(int));
    int* place = calloc(n + 1, sizeof(int));
    int* free_at = calloc(n + 1, sizeof(int));
    int* order = malloc(n * sizeof(int));
    int* chain = malloc(n * sizeof(int));
    for (int v = 0; v <= n; v++) size[v] = 1;
    for (int v = n; v > 1; v--) {
        int p = parent[v];
        size[p] += size[v];
        if (!heavy[p] || size[v] > size[heavy[p]]) heavy[p] = v;
    }
    free_at[1] = 1;
    order[0] = 1;
    for (int v = 2; v <= n; v++) {
        place[v] = free_at[parent[v]];
        free_at[parent[v]] += size[v];
        free_at[v] = place[v] + 1;
        order[place[v]] = v;
    }
    len_at = calloc(n + 2, sizeof(int));
    seen = calloc(n + 2, 1);
    for (int head = 1; head <= n; head++) {
        if (head > 1 && heavy[parent[head]] == head) continue;
        int top = 0;
        for (int v = head; v; v = heavy[v]) chain[top++] = v;
        best = 0;
        int from = 0, to = 0;
        for (int k = top - 1; k >= 0; k--) {
            int v = chain[k], start = place[v], end = place[v] + size[v];
            if (to) {
                for (int i = start; i < from; i++) add_number(design[order[i]]);
                for (int i = to; i < end; i++) add_number(design[order[i]]);
            } else {
                for (int i = start; i < end; i++) add_number(design[order[i]]);
            }
            from = start;
            to = end;
            answer[v - 1] = best;
        }
        for (int i = from; i < to; i++) {
            seen[design[order[i]]] = 0;
            len_at[design[order[i]]] = 0;
        }
    }
    free(size);
    free(heavy);
    free(place);
    free(free_at);
    free(order);
    free(chain);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* design = calloc(n + 1, sizeof(int));
    int* parent = calloc(n + 1, sizeof(int));
    int* answer = calloc(n, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &design[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    longest_runs(n, parent, design, answer);
    for (int i = 0; i < n; i++) printf("%d ", answer[i]);
    printf("\n");
    return 0;
}
