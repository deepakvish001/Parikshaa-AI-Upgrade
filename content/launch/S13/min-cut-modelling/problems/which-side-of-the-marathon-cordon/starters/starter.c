#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* roads[i] is {u, v, c}, questions[i] is {u, v}. Writes "ALWAYS", "SOMETIMES" or "NEVER" to verdict[i]. */
void cordon_questions(int n, int m, int (*roads)[3], int q, int (*questions)[2], const char** verdict) {
    /* TODO: your code here */
    for (int i = 0; i < q; i++) verdict[i] = "NEVER";
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
