#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void refresh(int n, const int* v, int* tree, int* flag, int j) {
    if (j < 1 || j >= n) return;
    int now = v[j + 1] > v[j] ? 1 : 0;
    int change = now - flag[j];
    flag[j] = now;
    for (; change != 0 && j <= n; j += j & -j) tree[j] += change;
}

/* ops[k] is {1, i, x} or {2, l, r}. Writes the answers to out and returns how many. */
int rising_joints(int n, const int* volt, int q, int (*ops)[3], int* out) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
