#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* left[i] and right[i] are the junctions below i, 0 for none. Return the number of steps. */
int longest_zigzag(int n, const int* left, const int* right) {
    /* TODO: your code here */
    return 0;
}

static int lc[60001], rc[60001];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 1; i <= n; i++)
        if (scanf("%d %d", &lc[i], &rc[i]) != 2) return 0;
    printf("%d\n", longest_zigzag(n, lc, rc));
    return 0;
}
