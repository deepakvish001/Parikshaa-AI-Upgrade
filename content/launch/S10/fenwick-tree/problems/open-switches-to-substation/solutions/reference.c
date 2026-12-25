#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* parent[v] is the parent of point v (v >= 2). Writes the type 2 answers to out and returns how many. */
int open_switches(int n, const int* parent, int q, int (*ops)[2], int* out) {
    int* size = (int*)malloc((n + 1) * sizeof(int));
    int* start = (int*)malloc((n + 1) * sizeof(int));
    int* slot = (int*)malloc((n + 1) * sizeof(int));
    int* tree = (int*)calloc(n + 2, sizeof(int));
    int* state = (int*)calloc(n + 1, sizeof(int));
    int m = 0;
    for (int v = 1; v <= n; v++) size[v] = 1;
    for (int v = n; v >= 2; v--) size[parent[v]] += size[v];
    start[1] = 1;
    slot[1] = 2;
    for (int v = 2; v <= n; v++) {
        int p = parent[v];
        start[v] = slot[p];
        slot[p] += size[v];
        slot[v] = start[v] + 1;
    }
    for (int k = 0; k < q; k++) {
        int t = ops[k][0], v = ops[k][1];
        if (t == 1) {
            state[v] ^= 1;
            int change = state[v] ? 1 : -1;
            for (int at = start[v]; at <= n; at += at & -at) tree[at] += change;
            for (int at = start[v] + size[v]; at <= n; at += at & -at) tree[at] -= change;
        } else {
            int total = 0;
            for (int at = start[v]; at > 0; at -= at & -at) total += tree[at];
            out[m++] = total;
        }
    }
    free(size);
    free(start);
    free(slot);
    free(tree);
    free(state);
    return m;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    for (int v = 2; v <= n; v++) scanf("%d", &parent[v]);
    int (*ops)[2] = malloc(q * sizeof *ops);
    for (int k = 0; k < q; k++) scanf("%d %d", &ops[k][0], &ops[k][1]);
    int* out = (int*)malloc(q * sizeof(int));
    int m = open_switches(n, parent, q, ops, out);
    for (int i = 0; i < m; i++) printf("%d\n", out[i]);
    return 0;
}
