#include <stdio.h>

int out[5005];  /* the numbers called out, in order */
int out_len = 0;

/* Add 1, 2, ..., n to out, in this order, using recursion (no loop).
   Base case: n == 0. Recursive case: count up to n - 1 first, then add n.
   To add a number x: out[out_len++] = x; */
void count_up(int n) {
    /* TODO: your code here */
    return;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    count_up(n);
    for (int k = 0; k < out_len; k++) {
        if (k > 0) putchar(' ');
        printf("%d", out[k]);
    }
    putchar('\n');
    return 0;
}
