#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *b = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &b[i]);
    long long best = 0;
    int bestCnt = 0;
    /* TODO: find the most common change b[i + 1] - b[i] (the smaller one on a tie) and its count */
    printf("%lld %d\n", best, bestCnt);
    free(b);
    return 0;
}
