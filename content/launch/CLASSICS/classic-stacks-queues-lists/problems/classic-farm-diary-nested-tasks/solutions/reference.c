#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* val, after, side use entries 1..n. Write the n work codes into answer. */
void flatten_diary(int n, const int* val, const int* after, const int* side, int* answer) {
    int* waiting = (int*)malloc((n + 1) * sizeof(int));
    int top = 0, filled = 0, node = 1;
    while (node) {
        answer[filled++] = val[node];
        if (side[node]) {
            if (after[node]) waiting[top++] = after[node];
            node = side[node];
        } else if (after[node]) {
            node = after[node];
        } else {
            node = top > 0 ? waiting[--top] : 0;
        }
    }
    free(waiting);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* val = (int*)calloc(n + 1, sizeof(int));
    int* after = (int*)calloc(n + 1, sizeof(int));
    int* side = (int*)calloc(n + 1, sizeof(int));
    int* answer = (int*)calloc(n, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &val[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &after[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &side[i]);
    flatten_diary(n, val, after, side, answer);
    for (int i = 0; i < n; i++) printf("%d ", answer[i]);
    printf("\n");
    return 0;
}
