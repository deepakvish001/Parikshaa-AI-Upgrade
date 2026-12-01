#include <stdio.h>

int out[5005];  /* the numbers called out, in order */
int out_len = 0;

void count_up(int n) {
    /* Base case: counting up to 0 says nothing. */
    if (n == 0) return;
    /* Leap of faith: count_up(n - 1) says 1 .. n - 1. We say n after it, on the way back up. */
    count_up(n - 1);
    out[out_len++] = n;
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
