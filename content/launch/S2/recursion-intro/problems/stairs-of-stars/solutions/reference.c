#include <stdio.h>

static char out[200000];  /* the rows of the staircase, top to bottom */
static int len = 0;

void stairs(int n) {
    /* Base case: a staircase with 0 steps has no rows. */
    if (n == 0) return;
    /* Leap of faith: stairs(n - 1) adds rows 1 .. n - 1. We add the row of n stars after it. */
    stairs(n - 1);
    for (int k = 0; k < n; k++) out[len++] = '*';
    out[len++] = '\n';
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    stairs(n);
    fwrite(out, 1, len, stdout);
    return 0;
}
