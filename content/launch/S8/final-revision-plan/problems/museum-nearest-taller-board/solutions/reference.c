#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Fills answer with the 1-based number of the closest strictly taller board, or -1. */
void closest_taller(const int* heights, int n, int* answer) {
    int* left = (int*)malloc(n * sizeof(int));
    int* stack = (int*)malloc(n * sizeof(int));
    int top = 0;
    for (int i = 0; i < n; i++) {
        while (top > 0 && heights[stack[top - 1]] <= heights[i]) top--;
        left[i] = top > 0 ? stack[top - 1] : -1;
        stack[top++] = i;
    }
    top = 0;
    for (int i = n - 1; i >= 0; i--) {
        while (top > 0 && heights[stack[top - 1]] <= heights[i]) top--;
        int right = top > 0 ? stack[top - 1] : -1;
        if (left[i] >= 0 && (right < 0 || i - left[i] <= right - i)) answer[i] = left[i] + 1;
        else answer[i] = right >= 0 ? right + 1 : -1;
        stack[top++] = i;
    }
    free(left);
    free(stack);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* heights = (int*)malloc(n * sizeof(int));
    int* answer = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &heights[i]);
    closest_taller(heights, n, answer);
    for (int i = 0; i < n; i++) printf("%d ", answer[i]);
    printf("\n");
    free(heights);
    free(answer);
    return 0;
}
