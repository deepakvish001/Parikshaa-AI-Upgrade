#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int kth_weight(int n, const int* val, const int* left, const int* right, int k) {
    int* stack = (int*)malloc(n * sizeof(int));
    int top = 0, node = 1;
    while (1) {
        while (node != 0) {
            stack[top++] = node;
            node = left[node];
        }
        node = stack[--top];
        k--;
        if (k == 0) {
            free(stack);
            return val[node];
        }
        node = right[node];
    }
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* val = (int*)calloc(n + 1, sizeof(int));
    int* left = (int*)calloc(n + 1, sizeof(int));
    int* right = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d %d %d", &val[i], &left[i], &right[i]);
    int k;
    if (scanf("%d", &k) != 1) return 0;
    printf("%d\n", kth_weight(n, val, left, right, k));
    return 0;
}
