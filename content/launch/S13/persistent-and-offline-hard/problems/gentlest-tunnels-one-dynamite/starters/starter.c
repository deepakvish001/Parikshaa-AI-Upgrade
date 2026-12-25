#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int u, v, w;
} Tunnel;

/* questions[j] = {c, k}. Writes the q answers into answer. */
void kth_hardest(int n, int m, const Tunnel* tunnels, int q, const int (*questions)[2], int* answer) {
    /* TODO: your code here */
    for (int j = 0; j < q; j++) answer[j] = 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
