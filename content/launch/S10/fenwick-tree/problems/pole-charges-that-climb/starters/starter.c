#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void add(int n, long long* tree, int at, long long value) {
    for (; at <= n; at += at & -at) tree[at] += value;
}

/* ops[k] is {1, l, r, a, d} or {2, i, 0, 0, 0}. Writes the type 2 answers to out and returns how many. */
int pole_charges(int n, int q, int (*ops)[5], long long* out) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
