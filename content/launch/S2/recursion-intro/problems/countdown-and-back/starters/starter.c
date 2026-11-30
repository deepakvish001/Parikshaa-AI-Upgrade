#include <stdio.h>

int out[10010];  /* the step numbers called, in order */
int out_len = 0;

/* Add n, n - 1, ..., 1 and then 1, 2, ..., n to out, using recursion (no loop).
   Base case: n == 0. Recursive case: add n, do the trip for n - 1, add n again.
   To add a number x: out[out_len++] = x; */
void down_and_back(int n) {
    /* TODO: your code here */
    return;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    down_and_back(n);
    for (int k = 0; k < out_len; k++) {
        if (k > 0) putchar(' ');
        printf("%d", out[k]);
    }
    putchar('\n');
    return 0;
}
