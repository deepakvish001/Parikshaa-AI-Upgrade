#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long w;
    int k;
    int* stops;
} Line;


/* The stops of a line are 0..n-1 in riding order. Fills answer[0..q-1]. */
void count_cheap_pairs(int n, int m, const Line* lines, int q, const long long* budgets, long long* answer) {
    /* TODO: your code here */
    for (int i = 0; i < q; i++) answer[i] = 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
