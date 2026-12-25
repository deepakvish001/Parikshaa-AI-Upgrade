#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* digit is indexed 1..n; up[i] is the box before box i, for i = 2..n. Returns the count. */
int mirror_trails(int n, const int* digit, const int* up) {
    int* first = (int*)calloc(n + 1, sizeof(int));
    int* after = (int*)calloc(n + 1, sizeof(int));
    int* todo = (int*)malloc((n + 1) * sizeof(int));
    int* mask = (int*)calloc(n + 1, sizeof(int));
    for (int box = 2; box <= n; box++) {
        after[box] = first[up[box]];
        first[up[box]] = box;
    }
    int total = 0, top = 0;
    todo[top++] = 1;
    while (top > 0) {
        int box = todo[--top];
        mask[box] ^= 1 << digit[box];
        if (!first[box] && !(mask[box] & (mask[box] - 1))) total++;
        for (int child = first[box]; child; child = after[child]) {
            mask[child] = mask[box];
            todo[top++] = child;
        }
    }
    free(first);
    free(after);
    free(todo);
    free(mask);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* digit = (int*)calloc(n + 1, sizeof(int));
    int* up = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &digit[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &up[i]);
    printf("%d\n", mirror_trails(n, digit, up));
    free(digit);
    free(up);
    return 0;
}
