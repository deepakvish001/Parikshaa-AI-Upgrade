#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* low[v-1] and high[v-1] receive the first and last joint of the part of joint v. */
void joint_ends(int n, const int* walking, const int* repair, int* low, int* high) {
    int* left = (int*)calloc(n + 1, sizeof(int));
    int* right = (int*)calloc(n + 1, sizeof(int));
    int* stack = (int*)malloc(n * sizeof(int));
    int top = 0, done = n - 1;
    stack[top++] = repair[n - 1];
    for (int i = n - 2; i >= 0; i--) {
        int joint = repair[i], last = 0;
        while (top > 0 && stack[top - 1] == walking[done]) {
            last = stack[--top];
            done--;
        }
        if (last) left[last] = joint;
        else right[stack[top - 1]] = joint;
        stack[top++] = joint;
    }
    for (int i = 0; i < n; i++) {
        int v = repair[i];
        low[v - 1] = left[v] ? low[left[v] - 1] : v;
        high[v - 1] = right[v] ? high[right[v] - 1] : v;
    }
    free(left);
    free(right);
    free(stack);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* walking = (int*)malloc(n * sizeof(int));
    int* repair = (int*)malloc(n * sizeof(int));
    int* low = (int*)malloc(n * sizeof(int));
    int* high = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &walking[i]);
    for (int i = 0; i < n; i++) scanf("%d", &repair[i]);
    joint_ends(n, walking, repair, low, high);
    for (int i = 0; i < n; i++) printf("%d %d\n", low[i], high[i]);
    free(walking);
    free(repair);
    free(low);
    free(high);
    return 0;
}
