#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void refresh(int n, const int* v, int* tree, int* flag, int j) {
    if (j < 1 || j >= n) return;
    int now = v[j + 1] > v[j] ? 1 : 0;
    int change = now - flag[j];
    flag[j] = now;
    for (; change != 0 && j <= n; j += j & -j) tree[j] += change;
}

/* ops[k] is {1, i, x} or {2, l, r}. Writes the answers to out and returns how many. */
int rising_joints(int n, const int* volt, int q, int (*ops)[3], int* out) {
    int* v = (int*)calloc(n + 1, sizeof(int));
    int* tree = (int*)calloc(n + 1, sizeof(int));
    int* flag = (int*)calloc(n + 1, sizeof(int));
    int m = 0;
    for (int i = 1; i <= n; i++) v[i] = volt[i - 1];
    for (int j = 1; j < n; j++) refresh(n, v, tree, flag, j);
    for (int k = 0; k < q; k++) {
        int t = ops[k][0], a = ops[k][1], b = ops[k][2];
        if (t == 1) {
            v[a] = b;
            refresh(n, v, tree, flag, a - 1);
            refresh(n, v, tree, flag, a);
        } else {
            int s = 0;
            for (int j = b - 1; j > 0; j -= j & -j) s += tree[j];
            for (int j = a - 1; j > 0; j -= j & -j) s -= tree[j];
            out[m++] = s;
        }
    }
    free(v);
    free(tree);
    free(flag);
    return m;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* volt = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &volt[i]);
    int (*ops)[3] = malloc(q * sizeof *ops);
    for (int k = 0; k < q; k++) scanf("%d %d %d", &ops[k][0], &ops[k][1], &ops[k][2]);
    int* out = (int*)malloc(q * sizeof(int));
    int m = rising_joints(n, volt, q, ops, out);
    for (int i = 0; i < m; i++) printf("%d\n", out[i]);
    return 0;
}
