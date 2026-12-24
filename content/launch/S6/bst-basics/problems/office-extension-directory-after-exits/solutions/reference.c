#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the remaining numbers in top-first order into order; returns how many. */
int remove_staff(int n, int* val, int* left, int* right, int q, const int* leavers, int* order) {
    int root = 1;
    for (int i = 0; i < q; i++) {
        int x = leavers[i], above = 0, node = root;
        while (node && val[node] != x) {
            above = node;
            node = x < val[node] ? left[node] : right[node];
        }
        if (!node) continue;
        if (left[node] && right[node]) {
            int low_up = node, low = left[node];
            while (right[low]) {
                low_up = low;
                low = right[low];
            }
            int high_up = node, high = right[node];
            while (left[high]) {
                high_up = high;
                high = left[high];
            }
            int take_low = x - val[low] <= val[high] - x;
            int pick = take_low ? low : high;
            val[node] = val[pick];
            above = take_low ? low_up : high_up;
            node = pick;
        }
        int child = left[node] ? left[node] : right[node];
        if (!above) root = child;
        else if (left[above] == node) left[above] = child;
        else right[above] = child;
    }
    int count = 0, top = 0;
    int* todo = (int*)malloc((n + 1) * sizeof(int));
    if (root) todo[top++] = root;
    while (top > 0) {
        int u = todo[--top];
        order[count++] = val[u];
        if (right[u]) todo[top++] = right[u];
        if (left[u]) todo[top++] = left[u];
    }
    free(todo);
    return count;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* val = (int*)calloc(n + 1, sizeof(int));
    int* left = (int*)calloc(n + 1, sizeof(int));
    int* right = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d %d %d", &val[i], &left[i], &right[i]);
    int q;
    if (scanf("%d", &q) != 1) return 0;
    int* leavers = (int*)malloc(q * sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d", &leavers[i]);
    int count = remove_staff(n, val, left, right, q, leavers, order);
    if (count == 0) printf("-1");
    for (int i = 0; i < count; i++) printf("%d ", order[i]);
    printf("\n");
    return 0;
}
