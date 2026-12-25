#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the largest total strength of a set of herbs whose OR of codes is at most L. */
long long best_strength(int L, int n, const int* code, const int* strength) {
    long long best = 0;
    for (int b = -1; b < 30; b++) {
        if (b >= 0 && (L >> b & 1) == 0) continue;
        int mask = b < 0 ? L : (L ^ (1 << b)) | ((1 << b) - 1);
        long long total = 0;
        for (int i = 0; i < n; i++)
            if ((code[i] | mask) == mask) total += strength[i];
        if (total > best) best = total;
    }
    return best;
}

int main(void) {
    int n, L;
    if (scanf("%d %d", &n, &L) != 2) return 0;
    int* code = (int*)malloc(sizeof(int) * n);
    int* strength = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) if (scanf("%d", &code[i]) != 1) return 0;
    for (int i = 0; i < n; i++) if (scanf("%d", &strength[i]) != 1) return 0;
    printf("%lld\n", best_strength(L, n, code, strength));
    return 0;
}
