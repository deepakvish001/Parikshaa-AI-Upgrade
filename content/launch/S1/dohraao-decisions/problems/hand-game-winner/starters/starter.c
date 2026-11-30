#include <stdio.h>

int main(void) {
    char a, b;
    if (scanf(" %c %c", &a, &b) != 2) return 0;   /* the 2 moves (each R, P or S) are already read */

    /* yahan likho: print FIRST if the first move wins, SECOND if the second move wins, or DRAW if both moves are the same */

    return 0;
}
