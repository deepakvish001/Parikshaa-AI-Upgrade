#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* col[1..n] are the colours, col[0] and col[n + 1] are 0. Write the q counts into out. */
void matching_joins(int n, const int* col, int q, const int* cuts, int* out) {
    int* left = (int*)malloc((n + 2) * sizeof(int));
    int* right = (int*)malloc((n + 2) * sizeof(int));
    for (int i = 0; i < n + 2; i++) {
        left[i] = i - 1;
        right[i] = i + 1;
    }
    int same = 0;
    for (int i = 1; i < n; i++) same += col[i] == col[i + 1];
    for (int k = 0; k < q; k++) {
        int x = cuts[k], a = left[x], b = right[x];
        same -= (col[a] == col[x]) + (col[x] == col[b]);
        same += a > 0 && b <= n && col[a] == col[b];
        right[a] = b;
        left[b] = a;
        out[k] = same;
    }
    free(left);
    free(right);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* col = (int*)calloc(n + 2, sizeof(int));
    int* cuts = (int*)malloc(q * sizeof(int));
    int* out = (int*)calloc(q, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &col[i]);
    for (int i = 0; i < q; i++) scanf("%d", &cuts[i]);
    matching_joins(n, col, q, cuts, out);
    for (int i = 0; i < q; i++) printf("%s%d", i ? " " : "", out[i]);
    printf("\n");
    return 0;
}
