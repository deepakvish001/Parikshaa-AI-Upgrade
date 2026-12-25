#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* ops[k] is {1, i, x} or {2, l, s}. Writes the answers to out and returns how many. */
int farthest_house(int n, const long long* need, int q, long long (*ops)[3], int* out) {
    long long* now = (long long*)calloc(n + 1, sizeof(long long));
    long long* tree = (long long*)calloc(n + 1, sizeof(long long));
    int m = 0, top = 1;
    for (int i = 1; i <= n; i++) {
        now[i] = need[i - 1];
        tree[i] += now[i];
        int j = i + (i & -i);
        if (j <= n) tree[j] += tree[i];
    }
    while (top * 2 <= n) top *= 2;
    for (int k = 0; k < q; k++) {
        int a = (int)ops[k][1];
        if (ops[k][0] == 1) {
            long long change = ops[k][2] - now[a];
            now[a] = ops[k][2];
            for (; a <= n; a += a & -a) tree[a] += change;
        } else {
            long long left = ops[k][2];
            for (int j = a - 1; j > 0; j -= j & -j) left += tree[j];
            int at = 0;
            for (int step = top; step > 0; step /= 2) {
                if (at + step <= n && tree[at + step] <= left) {
                    at += step;
                    left -= tree[at];
                }
            }
            out[m++] = at;
        }
    }
    free(now);
    free(tree);
    return m;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long* need = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &need[i]);
    long long (*ops)[3] = malloc(q * sizeof *ops);
    for (int k = 0; k < q; k++) scanf("%lld %lld %lld", &ops[k][0], &ops[k][1], &ops[k][2]);
    int* out = (int*)malloc(q * sizeof(int));
    int m = farthest_house(n, need, q, ops, out);
    for (int i = 0; i < m; i++) printf("%d\n", out[i]);
    return 0;
}
