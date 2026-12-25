#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the number of suspects and writes the smallest suspect node. */
int suspects(int n, const int* val, const int* left, const int* right, int* smallest) {
    int* order = (int*)malloc(n * sizeof(int));
    int* stack = (int*)malloc(n * sizeof(int));
    int* a = (int*)malloc((n + 2) * sizeof(int));
    int top = 0, node = 1, size = 0;
    while (top > 0 || node) {
        while (node) {
            stack[top++] = node;
            node = left[node];
        }
        node = stack[--top];
        order[size++] = node;
        node = right[node];
    }
    a[0] = 0;
    for (int i = 0; i < n; i++) a[i + 1] = val[order[i]];
    a[n + 1] = 1000000001;
    int total = 0;
    for (int i = 1; i < n; i++) total += a[i] >= a[i + 1];
    int count = 0, best = n + 1;
    for (int p = 1; total > 0 && p <= n; p++) {
        int near = (p > 1 && a[p - 1] >= a[p]) + (p < n && a[p] >= a[p + 1]);
        if (near == total && a[p + 1] - a[p - 1] >= 2) {
            count++;
            if (order[p - 1] < best) best = order[p - 1];
        }
    }
    free(order);
    free(stack);
    free(a);
    if (total == 0) {
        *smallest = 0;
        return 0;
    }
    if (count == 0) {
        *smallest = -1;
        return -1;
    }
    *smallest = best;
    return count;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* val = (int*)calloc(n + 1, sizeof(int));
    int* left = (int*)calloc(n + 1, sizeof(int));
    int* right = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d %d %d", &val[i], &left[i], &right[i]);
    int smallest;
    int count = suspects(n, val, left, right, &smallest);
    printf("%d %d\n", count, smallest);
    return 0;
}
