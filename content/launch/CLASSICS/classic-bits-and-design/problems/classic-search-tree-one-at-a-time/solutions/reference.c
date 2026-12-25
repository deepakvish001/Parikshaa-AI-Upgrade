#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Node i has number value[i] and children left[i], right[i] (0 = none). Root is 1. */
int *value, *left_of, *right_of;
static int path[30005];
static int top = 0;
static void push_left(int node) {
    while (node) {
        path[top++] = node;
        node = left_of[node];
    }
}

void cursor_start(void) {
    push_left(1);
}

int cursor_has_next(void) {
    return top > 0;
}

int cursor_next(void) {
    if (top == 0) return -1;
    int node = path[--top];
    push_left(right_of[node]);
    return value[node];
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    value = (int*)calloc(n + 1, sizeof(int));
    left_of = (int*)calloc(n + 1, sizeof(int));
    right_of = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d %d %d", &value[i], &left_of[i], &right_of[i]);
    cursor_start();
    while (q--) {
        char op;
        if (scanf(" %c", &op) != 1) break;
        if (op == 'h') printf("%d\n", cursor_has_next() ? 1 : 0);
        else printf("%d\n", cursor_next());
    }
    return 0;
}
