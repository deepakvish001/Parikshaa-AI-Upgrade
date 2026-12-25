#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int wrong_boards(int n, const int* val, const int* left, const int* right) {
    int total = 0, top = 1;
    int* node = (int*)malloc((n + 1) * sizeof(int));
    int* lo = (int*)malloc((n + 1) * sizeof(int));
    int* hi = (int*)malloc((n + 1) * sizeof(int));
    node[0] = 1;
    lo[0] = 0;
    hi[0] = 1000000001;
    while (top > 0) {
        top--;
        int u = node[top], low = lo[top], high = hi[top];
        if (val[u] <= low || val[u] >= high) total++;
        if (left[u] != 0) {
            node[top] = left[u];
            lo[top] = low;
            hi[top++] = val[u] < high ? val[u] : high;
        }
        if (right[u] != 0) {
            node[top] = right[u];
            lo[top] = val[u] > low ? val[u] : low;
            hi[top++] = high;
        }
    }
    free(node);
    free(lo);
    free(hi);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* val = (int*)calloc(n + 1, sizeof(int));
    int* left = (int*)calloc(n + 1, sizeof(int));
    int* right = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d %d %d", &val[i], &left[i], &right[i]);
    printf("%d\n", wrong_boards(n, val, left, right));
    return 0;
}
