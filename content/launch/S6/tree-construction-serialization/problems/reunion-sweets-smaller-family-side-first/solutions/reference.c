#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the person numbers in queue order into order[0..n-1]. */
void sweet_queue(int n, const int* left, const int* right, int* order) {
    int* down = (int*)malloc(n * sizeof(int));
    int* size = (int*)calloc(n + 1, sizeof(int));
    int* stack = (int*)malloc((n + 1) * sizeof(int));
    int tail = 1, top = 0, count = 0;
    down[0] = 1;
    for (int i = 0; i < tail; i++) {
        int p = down[i];
        if (left[p]) down[tail++] = left[p];
        if (right[p]) down[tail++] = right[p];
    }
    for (int i = n - 1; i >= 0; i--) {
        int p = down[i];
        size[p] = 1 + size[left[p]] + size[right[p]];
    }
    stack[top++] = 1;
    while (top > 0) {
        int p = stack[--top];
        order[count++] = p;
        int first = left[p], second = right[p];
        if (size[second] < size[first] || !first) {
            first = right[p];
            second = left[p];
        }
        if (second) stack[top++] = second;
        if (first) stack[top++] = first;
    }
    free(down);
    free(size);
    free(stack);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* left = (int*)calloc(n + 1, sizeof(int));
    int* right = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)calloc(n, sizeof(int));
    for (int p = 1; p <= n; p++) scanf("%d %d", &left[p], &right[p]);
    sweet_queue(n, left, right, order);
    for (int i = 0; i < n; i++) printf("%s%d", i ? " " : "", order[i]);
    printf("\n");
    free(left);
    free(right);
    free(order);
    return 0;
}
