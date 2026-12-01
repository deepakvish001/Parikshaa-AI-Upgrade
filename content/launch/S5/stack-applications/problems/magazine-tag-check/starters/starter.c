#include <stdio.h>
#include <string.h>

/* tok[k] holds token k, like "<poem>" or "</poem>". Names have at most 8 letters. */
static char tok[50000][16];

/* Write "OK d" (d = the deepest nesting) or "BAD i" (i = the 1-based position of the first
   mistake, or m + 1 if some tags are still open at the end) into res. */
void check_tags(int m, char *res) {
    /* TODO: your code here */
    res[0] = '\0';
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
