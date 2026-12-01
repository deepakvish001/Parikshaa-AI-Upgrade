#include <stdio.h>
#include <stdlib.h>

typedef struct {
    long long r, f;
} Player;

/* Player i has p[i].r runs and fitness p[i].f. Pick between 1 and k players.
   The strength of a squad is (sum of its runs) * (smallest fitness in it). Return the largest strength.
   C has no priority queue: write a small min-heap of long long values. */
long long strongest_squad(Player *p, int n, int k) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
