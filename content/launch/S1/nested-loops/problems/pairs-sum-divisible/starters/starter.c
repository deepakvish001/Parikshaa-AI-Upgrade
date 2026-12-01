#include <stdio.h>

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;   /* the boxes and the children are already read */

    /* yahan likho: set a counter to 0 once; for each box i from 1 to n, run an inner loop over j from i + 1 to n and add 1 when (i + j) % k == 0; print the counter after both loops */

    return 0;
}
