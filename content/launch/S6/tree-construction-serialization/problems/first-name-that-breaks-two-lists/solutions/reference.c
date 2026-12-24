#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the 1-based index of the first clashing entry, or 0. */
int first_clash(int n, const int* first, const int* second) {
    int* where = (int*)calloc(n + 1, sizeof(int));
    int* stack = (int*)malloc(n * sizeof(int));
    char* used = (char*)calloc(n + 1, 1);
    int top = 0, wall = -1, open = 0, answer = 0;
    for (int i = 0; i < n; i++) where[second[i]] = i;
    for (int k = 0; k < n; k++) {
        int p = where[first[k]];
        while (top > 0 && stack[top - 1] < p) wall = stack[--top];
        used[p] = 1;
        while (used[open]) open++;
        if (open < wall) {
            answer = k + 1;
            break;
        }
        stack[top++] = p;
    }
    free(where);
    free(stack);
    free(used);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* first = (int*)malloc(n * sizeof(int));
    int* second = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &first[i]);
    for (int i = 0; i < n; i++) scanf("%d", &second[i]);
    printf("%d\n", first_clash(n, first, second));
    free(first);
    free(second);
    return 0;
}
