#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int unused; } Scores;
Scores* scores_new(int capacity, int life) { return NULL; }
void scores_save(Scores* s, int t, int match, int score) {}
int scores_read(Scores* s, int t, int match) { return -1; }
int scores_alive(Scores* s, int t) { return 0; }

int main(void) {
    /* read the input, solve, print */
    return 0;
}
