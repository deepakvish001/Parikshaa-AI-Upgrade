#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Nodes 1..n, root 1, 0 means no child. Exchange the two wrong numbers in val. */
void repair_tree(int n, int* val, const int* left, const int* right) {
    int* stack = (int*)malloc((n + 1) * sizeof(int));
    int top = 0, x = 1, prev = 0, first = 0, second = 0;
    while (top > 0 || x) {
        while (x) {
            stack[top++] = x;
            x = left[x];
        }
        x = stack[--top];
        if (prev && val[prev] > val[x]) {
            if (!first) first = prev;
            second = x;
        }
        prev = x;
        x = right[x];
    }
    int t = val[first];
    val[first] = val[second];
    val[second] = t;
    free(stack);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* val = (int*)calloc(4 * (n + 1), sizeof(int));
    int *left = val + n + 1, *right = left + n + 1, *before = right + n + 1;
    for (int i = 1; i <= n; i++) {
        scanf("%d %d %d", &val[i], &left[i], &right[i]);
        before[i] = val[i];
    }
    repair_tree(n, val, left, right);
    int small = 2000000000, big = 0;
    for (int i = 1; i <= n; i++)
        if (val[i] != before[i]) {
            if (val[i] < small) small = val[i];
            if (val[i] > big) big = val[i];
        }
    printf("%d %d\n", small, big);
    return 0;
}
