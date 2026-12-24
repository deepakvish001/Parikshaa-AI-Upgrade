#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the size of the largest tidy branch and writes its top node. */
int tidy_branch(int n, const int* val, const int* left, const int* right, int* top) {
    int* order = (int*)malloc(n * sizeof(int));
    int* good = (int*)malloc((n + 1) * sizeof(int));
    int* sz = (int*)calloc(n + 1, sizeof(int));
    int* low = (int*)malloc((n + 1) * sizeof(int));
    int* high = (int*)malloc((n + 1) * sizeof(int));
    order[0] = 1;
    int filled = 1;
    for (int i = 0; i < filled; i++) {
        int u = order[i];
        if (left[u]) order[filled++] = left[u];
        if (right[u]) order[filled++] = right[u];
    }
    for (int i = 0; i <= n; i++) {
        good[i] = 1;
        low[i] = high[i] = val[i];
    }
    int best = 0;
    *top = 0;
    for (int i = n - 1; i >= 0; i--) {
        int u = order[i], l = left[u], r = right[u];
        if (l) {
            good[u] = good[l] && high[l] < val[u];
            if (low[l] < low[u]) low[u] = low[l];
            if (high[l] > high[u]) high[u] = high[l];
        }
        if (r) {
            good[u] = good[u] && good[r] && low[r] > val[u];
            if (low[r] < low[u]) low[u] = low[r];
            if (high[r] > high[u]) high[u] = high[r];
        }
        sz[u] = 1 + sz[l] + sz[r];
        if (good[u] && high[u] - low[u] + 1 == sz[u]) {
            if (sz[u] > best || (sz[u] == best && u < *top)) {
                best = sz[u];
                *top = u;
            }
        }
    }
    free(order);
    free(good);
    free(sz);
    free(low);
    free(high);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* val = (int*)calloc(n + 1, sizeof(int));
    int* left = (int*)calloc(n + 1, sizeof(int));
    int* right = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d %d %d", &val[i], &left[i], &right[i]);
    int top;
    int best = tidy_branch(n, val, left, right, &top);
    printf("%d %d\n", best, top);
    return 0;
}
