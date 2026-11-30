#include <stdio.h>

static int values[100000];
static char r[1000000];

/* Write all n values into res as one string, joined by ", " (a comma and a space).
   Nothing comes after the last value. Example: 12 -5 0 gives "12, -5, 0".
   Tip: sprintf(res + len, "%d", x) writes x at position len and returns how many characters it wrote. */
void join_with_commas(const int *v, int n, char *res) {
    /* TODO: your code here */
    res[0] = '\0';
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &values[i]);
    join_with_commas(values, n, r);
    fputs(r, stdout);
    putchar('\n');
    return 0;
}
