#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    int *qs = malloc(sizeof(int) * q);
    int N = 2;
    for (int i = 0; i < q; i++) {
        scanf("%d", &qs[i]);
        if (qs[i] > N) N = qs[i];
    }
    /* Sieve of Eratosthenes: isP[x] = 1 when x is prime. Crossing starts at p * p. */
    char *isP = malloc(N + 1);
    for (int i = 0; i <= N; i++) isP[i] = 1;
    isP[0] = isP[1] = 0;
    for (long long p = 2; p * p <= N; p++)
        if (isP[p])
            for (long long m = p * p; m <= N; m += p) isP[m] = 0;
    /* Prefix maximum of the gaps, and the smaller prime of the first pair that reaches it. */
    int *gapAt = calloc(N + 1, sizeof(int));
    int *fromAt = calloc(N + 1, sizeof(int));
    int last = 0, best = 0, bestFrom = 0;
    for (int x = 2; x <= N; x++) {
        if (isP[x]) {
            if (last > 0 && x - last > best) {
                best = x - last;
                bestFrom = last;
            }
            last = x;
        }
        gapAt[x] = best;
        fromAt[x] = bestFrom;
    }
    for (int i = 0; i < q; i++) {
        int n = qs[i];
        if (gapAt[n] == 0) printf("-1\n");
        else printf("%d %d %d\n", gapAt[n], fromAt[n], fromAt[n] + gapAt[n]);
    }
    free(qs); free(isP); free(gapAt); free(fromAt);
    return 0;
}
