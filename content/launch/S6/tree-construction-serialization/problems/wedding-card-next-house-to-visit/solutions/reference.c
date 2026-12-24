#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the next house after house h into answer[h - 1]. */
void next_houses(int n, const int* left, const int* right, int* answer) {
    int* stack = (int*)malloc((n + 1) * sizeof(int));
    int top = 0, previous = 0;
    stack[top++] = 1;
    for (int i = 0; i < n; i++) answer[i] = 0;
    while (top > 0) {
        int house = stack[--top];
        if (previous) answer[previous - 1] = house;
        previous = house;
        if (right[house]) stack[top++] = right[house];
        if (left[house]) stack[top++] = left[house];
    }
    free(stack);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* left = (int*)calloc(n + 1, sizeof(int));
    int* right = (int*)calloc(n + 1, sizeof(int));
    int* answer = (int*)calloc(n, sizeof(int));
    for (int h = 1; h <= n; h++) scanf("%d %d", &left[h], &right[h]);
    next_houses(n, left, right, answer);
    for (int i = 0; i < n; i++) printf("%s%d", i ? " " : "", answer[i]);
    printf("\n");
    free(left);
    free(right);
    free(answer);
    return 0;
}
