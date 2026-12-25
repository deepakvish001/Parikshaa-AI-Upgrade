#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* left[u], right[u] are the racks under u (0 = none). Writes the tops to tops[] and returns their count. */
int chart_tops(int n, const int* left, const int* right, const int* gone, int k, int* tops) {
    char* removed = (char*)calloc(n + 1, 1);
    char* loose = (char*)calloc(n + 1, 1);
    int* stack = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i < k; i++) removed[gone[i]] = 1;
    int count = 0, size = 0;
    stack[size++] = 1;
    loose[1] = 1;
    while (size > 0) {
        int u = stack[--size];
        if (loose[u] && !removed[u]) tops[count++] = u;
        int children[2] = {right[u], left[u]};
        for (int i = 0; i < 2; i++) {
            int v = children[i];
            if (v) {
                loose[v] = removed[u];
                stack[size++] = v;
            }
        }
    }
    free(removed);
    free(loose);
    free(stack);
    return count;
}

int main(void) {
    int n, k;
    if (scanf("%d", &n) != 1) return 0;
    int* left = (int*)calloc(n + 1, sizeof(int));
    int* right = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) {
        if (scanf("%d %d", &left[i], &right[i]) != 2) return 0;
    }
    if (scanf("%d", &k) != 1) return 0;
    int* gone = (int*)malloc((k + 1) * sizeof(int));
    for (int i = 0; i < k; i++) {
        if (scanf("%d", &gone[i]) != 1) return 0;
    }
    int* tops = (int*)malloc(n * sizeof(int));
    int count = chart_tops(n, left, right, gone, k, tops);
    printf("%d\n", count);
    for (int i = 0; i < count; i++) printf(i ? " %d" : "%d", tops[i]);
    if (count) printf("\n");
    free(left);
    free(right);
    free(gone);
    free(tops);
    return 0;
}
