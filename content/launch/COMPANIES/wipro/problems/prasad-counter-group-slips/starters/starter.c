#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* join: the next person, of group g, arrives. serve: the person served, or -1. */

void slip_line_start(int k) {
    /* TODO: your code here */
    (void)k;
}

void slip_line_join(int g) {
    /* TODO: your code here */
    (void)g;
}

int slip_line_serve(void) {
    /* TODO: your code here */
    return -1;
}

int main(void) {
    int q, k;
    if (scanf("%d %d", &q, &k) != 2) return 0;
    slip_line_start(k);
    while (q--) {
        char command;
        if (scanf(" %c", &command) != 1) break;
        if (command == 'J') {
            int g;
            if (scanf("%d", &g) != 1) break;
            slip_line_join(g);
        } else {
            printf("%d\n", slip_line_serve());
        }
    }
    return 0;
}
