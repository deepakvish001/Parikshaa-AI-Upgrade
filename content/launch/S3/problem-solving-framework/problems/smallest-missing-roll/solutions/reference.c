#include <stdio.h>
#include <stdlib.h>

/* The answer is at most n + 1, so only rolls 1..n+1 need a marker. */
int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char *seen = calloc(n + 2, 1);
    for (int i = 0; i < n; i++) {
        int r;
        if (scanf("%d", &r) != 1) return 0;
        if (r <= n + 1) seen[r] = 1;
    }
    int c = 1;
    while (seen[c]) c++;
    printf("%d\n", c);
    free(seen);
    return 0;
}
