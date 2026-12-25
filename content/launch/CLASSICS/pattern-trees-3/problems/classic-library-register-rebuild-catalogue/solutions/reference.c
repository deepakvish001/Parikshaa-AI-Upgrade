#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Fills closing[0..n-1] and returns n, or returns 0 when no search tree gives the register. */
int rebuild_shelf(int n, const int* pre, int* closing) {
    int* left = (int*)malloc(n * sizeof(int));
    int* right = (int*)malloc(n * sizeof(int));
    int* stack = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i < n; i++) left[i] = right[i] = -1;
    int top = 1, low = 0, made = n;
    stack[0] = 0;
    for (int i = 1; i < n && made; i++) {
        int code = pre[i];
        if (code < low) {
            made = 0;
            break;
        }
        int parent = -1;
        while (top > 0 && pre[stack[top - 1]] < code) parent = stack[--top];
        if (parent < 0) {
            left[stack[top - 1]] = i;
        } else {
            right[parent] = i;
            low = pre[parent];
        }
        stack[top++] = i;
    }
    if (made) {
        int size = 1, at = n;
        stack[0] = 0;
        while (size > 0) {
            int i = stack[--size];
            closing[--at] = pre[i];
            if (left[i] >= 0) stack[size++] = left[i];
            if (right[i] >= 0) stack[size++] = right[i];
        }
    }
    free(left);
    free(right);
    free(stack);
    return made;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* pre = (int*)malloc(n * sizeof(int));
    int* closing = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &pre[i]);
    int made = rebuild_shelf(n, pre, closing);
    if (made == 0) {
        printf("-1\n");
    } else {
        for (int i = 0; i < made; i++) printf("%s%d", i ? " " : "", closing[i]);
        printf("\n");
    }
    free(pre);
    free(closing);
    return 0;
}
