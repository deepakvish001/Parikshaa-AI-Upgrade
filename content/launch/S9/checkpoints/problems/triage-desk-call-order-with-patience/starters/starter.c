#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int u, i; } Waiting;
static int more_urgent(const void* x, const void* y) { const Waiting* a = x; const Waiting* b = y; if (a->u != b->u) return b->u - a->u; return a->i - b->i; }

/* u[i] is the urgency of patient i + 1. Write the patient numbers in call order into order. */
void call_order(int k, int n, const int* u, int* order) {
    /* TODO: your code here */
    for (int i = 0; i < n; i++) order[i] = 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
