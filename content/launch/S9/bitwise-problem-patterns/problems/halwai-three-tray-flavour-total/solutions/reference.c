#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a, b, c are the flavour numbers of the three trays. Returns the total modulo 1000000007. */
long long flavour_total(int n, const int* a, const int* b, const int* c) {
    const long long MOD = 1000000007LL;
    long long total = 0;
    for (int bit = 0; bit < 30; bit++) {
        long long noA = 0, noB = 0, hasC = 0;
        for (int i = 0; i < n; i++) {
            noA += !((a[i] >> bit) & 1);
            noB += !((b[i] >> bit) & 1);
            hasC += (c[i] >> bit) & 1;
        }
        long long boxes = (1LL * n * n - noA * noB) * hasC % MOD;
        total = (total + boxes * (1LL << bit)) % MOD;
    }
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(sizeof(int) * 3 * n);
    for (int i = 0; i < 3 * n; i++) scanf("%d", &a[i]);
    printf("%lld\n", flavour_total(n, a, a + n, a + 2 * n));
    free(a);
    return 0;
}
