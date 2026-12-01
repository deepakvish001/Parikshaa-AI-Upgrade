#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    static char line[100005];
    if (!fgets(line, sizeof line, stdin)) return 0;
    int m = atoi(line);
    for (int k = 0; k < m; k++) {
        if (!fgets(line, sizeof line, stdin)) line[0] = '\0';   /* 1 whole line of the speech */
        /* TODO: find the words (runs of letters) in line and count them without case */
    }
    /* TODO: print the most said word (the smallest on a tie) and its count, then the number of different words */
    return 0;
}
