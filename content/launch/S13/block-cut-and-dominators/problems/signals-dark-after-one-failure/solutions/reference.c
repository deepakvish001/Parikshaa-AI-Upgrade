#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *up, *jump_to, *depth;

static void add(int i, int p) {
    up[i] = p;
    depth[i] = depth[p] + 1;
    int j = jump_to[p];
    jump_to[i] = depth[p] - depth[j] == depth[j] - depth[jump_to[j]] ? jump_to[j] : p;
}

/* lowest common ancestor with one long jump a node */
static int meet(int a, int b) {
    if (depth[a] < depth[b]) {
        int t = a;
        a = b;
        b = t;
    }
    while (depth[a] > depth[b]) a = depth[jump_to[a]] >= depth[b] ? jump_to[a] : up[a];
    while (a != b) {
        int far = jump_to[a] != jump_to[b];
        a = far ? jump_to[a] : up[a];
        b = far ? jump_to[b] : up[b];
    }
    return a;
}

static int shallow(int a, int b) {
    return depth[a] <= depth[b] ? a : b;
}

/* Signal i has cables from the points first[i]..last[i]. Writes the answers into answer[1..n]. */
void dark_signals(int n, const int* first, const int* last, int* answer) {
    up = (int*)calloc(n + 1, sizeof(int));
    jump_to = (int*)calloc(n + 1, sizeof(int));
    depth = (int*)calloc(n + 1, sizeof(int));
    /* table[k][j]: the shallowest of meet(i - 1, i) for the 2^k values i that end at j */
    int* table[18];
    for (int k = 0; k < 18; k++) table[k] = (1 << k) <= n ? (int*)calloc(n + 1, sizeof(int)) : NULL;
    for (int i = 1; i <= n; i++) {
        int l = first[i], r = last[i], p = l;
        if (l < r) {
            int k = 0;
            while ((2 << k) <= r - l) k++;
            p = shallow(table[k][r], table[k][l + (1 << k)]);
        }
        add(i, p);
        table[0][i] = meet(i - 1, i);
        for (int k = 0; (2 << k) <= i; k++) table[k + 1][i] = shallow(table[k][i], table[k][i - (1 << k)]);
    }
    for (int i = 0; i <= n; i++) answer[i] = 0;
    for (int i = n; i >= 1; i--) answer[up[i]] += answer[i] + 1;
    for (int k = 0; k < 18; k++) free(table[k]);
    free(up);
    free(jump_to);
    free(depth);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* first = (int*)calloc(n + 1, sizeof(int));
    int* last = (int*)calloc(n + 1, sizeof(int));
    int* answer = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d %d", &first[i], &last[i]);
    dark_signals(n, first, last, answer);
    for (int i = 1; i <= n; i++) printf("%s%d", i > 1 ? " " : "", answer[i]);
    printf("\n");
    free(first);
    free(last);
    free(answer);
    return 0;
}
