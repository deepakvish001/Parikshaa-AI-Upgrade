#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long even_spells(int n, int k, int L, const int* r) {
    int* pre = (int*)calloc(n + 1, sizeof(int));
    int* seen = (int*)calloc(k, sizeof(int));
    for (int i = 0; i < n; i++) pre[i + 1] = (pre[i] + r[i]) % k;
    long long good = 0;
    for (int j = L; j <= n; j++) {
        seen[pre[j - L]]++;
        good += seen[pre[j]];
    }
    free(pre);
    free(seen);
    return good;
}

int main(void) {
    int n, k, L;
    if (scanf("%d %d %d", &n, &k, &L) != 3) return 0;
    int* r = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &r[i]);
    printf("%lld\n", even_spells(n, k, L, r));
    free(r);
    return 0;
}
