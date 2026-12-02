#include <stdio.h>
#include <stdlib.h>

#define LIMIT 1000000

int main(void) {
    unsigned char *omega = calloc(LIMIT + 1, 1);   /* distinct primes of x */
    for (int p = 2; p <= LIMIT; p++)
        if (omega[p] == 0)
            for (int m = p; m <= LIMIT; m += p) omega[m]++;
    int *pre[8];   /* pre[k][x] = how many of 1..x have exactly k distinct primes */
    for (int k = 1; k <= 7; k++) {
        pre[k] = malloc(sizeof(int) * (LIMIT + 1));
        pre[k][0] = 0;
        for (int x = 1; x <= LIMIT; x++) pre[k][x] = pre[k][x - 1] + (omega[x] == k);
    }
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        int n, k;
        scanf("%d %d", &n, &k);
        printf("%d\n", pre[k][n]);
    }
    for (int k = 1; k <= 7; k++) free(pre[k]);
    free(omega);
    return 0;
}
