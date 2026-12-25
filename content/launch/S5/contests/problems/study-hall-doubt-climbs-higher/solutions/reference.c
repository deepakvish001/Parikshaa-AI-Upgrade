#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* m[0..n-1] are the marks of seats 1..n. Fill solver[0..n-1] with seat numbers. */
void doubt_solvers(int n, const int* m, int* solver) {
    int* left = (int*)malloc(n * sizeof(int));
    int* right = (int*)malloc(n * sizeof(int));
    int* stack = (int*)malloc(n * sizeof(int));
    int top = 0;
    for (int i = 0; i < n; i++) {
        while (top > 0 && m[stack[top - 1]] <= m[i]) top--;
        left[i] = top > 0 ? stack[top - 1] : -1;
        stack[top++] = i;
    }
    top = 0;
    for (int i = n - 1; i >= 0; i--) {
        while (top > 0 && m[stack[top - 1]] <= m[i]) top--;
        right[i] = top > 0 ? stack[top - 1] : -1;
        stack[top++] = i;
    }
    /* left[i] becomes the seat that i asks */
    for (int i = 0; i < n; i++) {
        int a = left[i], b = right[i];
        if (a < 0 || (b >= 0 && (b - i < i - a || (b - i == i - a && m[b] > m[a])))) left[i] = b;
        solver[i] = 0;
    }
    /* walk each chain only up to the first seat already solved, then fill the path */
    for (int i = 0; i < n; i++) {
        int at = i;
        top = 0;
        while (!solver[at] && left[at] >= 0) {
            stack[top++] = at;
            at = left[at];
        }
        if (!solver[at]) solver[at] = at + 1;
        while (top > 0) solver[stack[--top]] = solver[at];
    }
    free(left);
    free(right);
    free(stack);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* m = (int*)malloc(n * sizeof(int));
    int* solver = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &m[i]);
    doubt_solvers(n, m, solver);
    for (int i = 0; i < n; i++) printf("%d%c", solver[i], i + 1 < n ? ' ' : '\n');
    free(m);
    free(solver);
    return 0;
}
