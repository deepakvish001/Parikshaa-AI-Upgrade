#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *votes = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%d", &votes[i]);
    /* Pass 1: Boyer-Moore with 2 candidates. Ids are at least 1, so 0 means "no candidate yet". */
    int c1 = 0, k1 = 0, c2 = 0, k2 = 0;
    for (int i = 0; i < n; i++) {
        int x = votes[i];
        if (x == c1) k1++;
        else if (x == c2) k2++;
        else if (k1 == 0) { c1 = x; k1 = 1; }
        else if (k2 == 0) { c2 = x; k2 = 1; }
        else { k1--; k2--; }
    }
    /* Pass 2: count the real votes of each candidate and keep those with more than n / 3. */
    int w[2], m = 0;
    int cand[2] = {c1, c2};
    for (int t = 0; t < 2; t++) {
        if (cand[t] == 0) continue;
        long long real = 0;
        for (int i = 0; i < n; i++) if (votes[i] == cand[t]) real++;
        if (3 * real > n) w[m++] = cand[t];
    }
    if (m == 2 && w[0] > w[1]) { int t = w[0]; w[0] = w[1]; w[1] = t; }
    if (m == 0) printf("-1\n");
    else if (m == 1) printf("%d\n", w[0]);
    else printf("%d %d\n", w[0], w[1]);
    free(votes);
    return 0;
}
