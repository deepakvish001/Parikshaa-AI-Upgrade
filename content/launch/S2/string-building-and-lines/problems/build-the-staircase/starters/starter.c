#include <stdio.h>

/* Write into out the whole staircase: n rows, row i has i '#' at the right end
   of a width of n, with spaces on the left and no spaces after the last '#'.
   End every row with '\n'. */
void staircase(int n, char *out) {
    /* TODO: your code here */
    out[0] = '\0';
}

int main(void) {
    static char out[1 << 20];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    staircase(n, out);
    fputs(out, stdout);
    return 0;
}
