#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Node i has number value[i] and children left[i], right[i] (0 = none). Root is 1. */
int *value, *left_of, *right_of;
/* TODO: your state and helpers here */

void cursor_start(void) {
    /* TODO: your code here */
}

int cursor_has_next(void) {
    /* TODO: your code here */
    return 0;
}

int cursor_next(void) {
    /* TODO: your code here */
    return -1;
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
