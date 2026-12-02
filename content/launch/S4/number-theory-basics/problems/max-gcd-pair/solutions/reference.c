#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *a = malloc(sizeof(int) * n);
    int M = 1;
    for (int i = 0; i < n; i++) {
        scanf("%d", &a[i]);
        if (a[i] > M) M = a[i];
    }
    /* cnt[v] = how many lengths equal v; the largest d with 2 multiples is the answer. */
    int *cnt = calloc(M + 1, sizeof(int));
    for (int i = 0; i < n; i++) cnt[a[i]]++;
    int best = 1;
    for (int d = M; d >= 1; d--) {
        int multiples = 0;
        for (int m = d; m <= M && multiples < 2; m += d) multiples += cnt[m];
        if (multiples >= 2) {
            best = d;
            break;
        }
    }
    int i1 = -1, i2 = -1;
    for (int i = 0; i < n && i2 < 0; i++) {
        if (a[i] % best != 0) continue;
        if (i1 < 0) i1 = i; else i2 = i;
    }
    printf("%d %d %d\n", best, i1 + 1, i2 + 1);
    free(a);
    free(cnt);
    return 0;
}
