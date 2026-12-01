#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char s[100005], p[100005];

int main(void) {
    int r;
    if (scanf("%100000s %100000s %d", s, p, &r) != 3) return 0;
    int *e = malloc(sizeof(int) * (size_t)r);   /* e[t]: the position (1-based) erased by wipe t + 1 */
    for (int t = 0; t < r; t++) scanf("%d", &e[t]);
    /* TODO: print the largest k such that p can still be read after the first k wipes, or -1 */
    printf("0\n");
    free(e);
    return 0;
}
