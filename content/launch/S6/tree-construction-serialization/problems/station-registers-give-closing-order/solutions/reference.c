#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the codes in closing order into order[0..n-1]. */
void closing_order(int n, const int* opening, const int* track, int* order) {
    int* left = (int*)calloc(n + 1, sizeof(int));
    int* right = (int*)calloc(n + 1, sizeof(int));
    int* stack = (int*)malloc((n + 1) * sizeof(int));
    int top = 0, done = 0, write = n;
    stack[top++] = opening[0];
    for (int i = 1; i < n; i++) {
        int code = opening[i], last = 0;
        while (top > 0 && stack[top - 1] == track[done]) {
            last = stack[--top];
            done++;
        }
        if (last) right[last] = code;
        else left[stack[top - 1]] = code;
        stack[top++] = code;
    }
    top = 0;
    stack[top++] = opening[0];
    while (top > 0) {
        int at = stack[--top];
        order[--write] = at;
        if (left[at]) stack[top++] = left[at];
        if (right[at]) stack[top++] = right[at];
    }
    free(left);
    free(right);
    free(stack);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* opening = (int*)malloc(n * sizeof(int));
    int* track = (int*)malloc(n * sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &opening[i]);
    for (int i = 0; i < n; i++) scanf("%d", &track[i]);
    closing_order(n, opening, track, order);
    for (int i = 0; i < n; i++) printf("%s%d", i ? " " : "", order[i]);
    printf("\n");
    free(opening);
    free(track);
    free(order);
    return 0;
}
