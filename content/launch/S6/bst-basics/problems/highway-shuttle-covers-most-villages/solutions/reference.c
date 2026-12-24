#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the count and writes the first milestone of the stretch. */
int best_run(int n, const int* val, const int* left, const int* right, int d, int* first) {
    int* a = (int*)malloc(n * sizeof(int));
    int* stack = (int*)malloc(n * sizeof(int));
    int top = 0, node = 1, size = 0;
    while (top > 0 || node) {
        while (node) {
            stack[top++] = node;
            node = left[node];
        }
        node = stack[--top];
        a[size++] = val[node];
        node = right[node];
    }
    int best = 0, start = 0;
    *first = 0;
    for (int end = 0; end < n; end++) {
        while (a[end] - a[start] > d) start++;
        if (end - start + 1 > best) {
            best = end - start + 1;
            *first = a[start];
        }
    }
    free(a);
    free(stack);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* val = (int*)calloc(n + 1, sizeof(int));
    int* left = (int*)calloc(n + 1, sizeof(int));
    int* right = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d %d %d", &val[i], &left[i], &right[i]);
    int d, first;
    if (scanf("%d", &d) != 1) return 0;
    int count = best_run(n, val, left, right, d, &first);
    printf("%d %d\n", count, first);
    return 0;
}
