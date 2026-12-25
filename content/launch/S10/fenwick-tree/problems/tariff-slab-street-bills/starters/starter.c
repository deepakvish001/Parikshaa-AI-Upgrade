#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void add(int n, long long* tree, int at, long long value) {
    for (; at <= n; at += at & -at) tree[at] += value;
}

static long long bill(const long long* times, const long long* less, const long long* cost, int i) {
    long long a = 0, b = 0;
    for (int at = i; at > 0; at -= at & -at) {
        a += times[at];
        b += less[at];
    }
    return a * cost[i] - b;
}

/* ops[k] is {1, l, r, x} or {2, l, r, 0}. Writes the type 2 answers to out and returns how many. */
int street_bills(int n, const int* rate, int q, int (*ops)[4], long long* out) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
