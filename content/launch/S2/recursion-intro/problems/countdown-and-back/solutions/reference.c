#include <stdio.h>

int out[10010];  /* the step numbers called, in order */
int out_len = 0;

void down_and_back(int n) {
    /* Base case: no steps left, so turn around. */
    if (n == 0) return;
    out[out_len++] = n;
    /* Leap of faith: down_and_back(n - 1) does the whole trip below step n. */
    down_and_back(n - 1);
    out[out_len++] = n;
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
