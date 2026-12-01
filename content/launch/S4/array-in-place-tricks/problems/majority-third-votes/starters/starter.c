#include <stdio.h>
#include <stdlib.h>

void solve(int n, int *votes) {
    /* TODO: print the ids with more than n / 3 votes in increasing order on 1 line, or -1 if none. */
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *votes = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%d", &votes[i]);
    solve(n, votes);
    free(votes);
    return 0;
}
