#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* inviter[i] for i = 2..n, joy[i] for i = 1..n. */
long long best_stage(int n, const int* inviter, const int* joy) {
    long long* sit = (long long*)malloc((n + 1) * sizeof(long long));
    long long* stand = (long long*)calloc(n + 1, sizeof(long long));
    for (int g = 1; g <= n; g++) sit[g] = joy[g];
    for (int g = n; g >= 2; g--) {
        int p = inviter[g];
        sit[p] += stand[g];
        stand[p] += sit[g] > stand[g] ? sit[g] : stand[g];
    }
    long long best = sit[1] > stand[1] ? sit[1] : stand[1];
    free(sit);
    free(stand);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* joy = (int*)calloc(n + 1, sizeof(int));
    int* inviter = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &joy[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &inviter[i]);
    printf("%lld\n", best_stage(n, inviter, joy));
    free(joy);
    free(inviter);
    return 0;
}
