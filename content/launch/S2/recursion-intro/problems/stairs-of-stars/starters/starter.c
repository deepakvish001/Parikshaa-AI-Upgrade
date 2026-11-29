#include <stdio.h>

static char out[200000];  /* add each row (n stars and '\n') here, top to bottom */
static int len = 0;

/* Add the rows 1 .. n to out. Use recursion: first stairs(n - 1), then the row of n stars.
   Do not forget the base case. */
void stairs(int n) {
    /* TODO: your code here */
    return;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    stairs(n);
    fwrite(out, 1, len, stdout);
    return 0;
}
