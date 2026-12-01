#include <stdio.h>
#include <stdlib.h>

/* One pass; i == n closes the last stretch; strict > keeps the earliest on a tie. */
int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *h = malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++)
        if (scanf("%d", &h[i]) != 1) return 0;
    int bestLen = 0, bestStart = 0, runStart = 0;
    for (int i = 1; i <= n; i++) {
        if (i == n || h[i] != h[i - 1]) {
            int runLen = i - runStart;
            if (runLen > bestLen) {
                bestLen = runLen;
                bestStart = runStart;
            }
            runStart = i;
        }
    }
    printf("%d %d\n", bestLen, bestStart + 1);
    free(h);
    return 0;
}
