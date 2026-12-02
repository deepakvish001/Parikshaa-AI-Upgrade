#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *cand = malloc(sizeof(int) * (size_t)n);
    int *withb = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%d", &cand[i]);
    int size = n, ans = 0;
    for (int b = 29; b >= 0; b--) {   /* bits are numbered from 0, the lowest bit */
        int m = 0;
        for (int i = 0; i < size; i++)
            if ((cand[i] >> b) & 1) withb[m++] = cand[i];
        if (m >= 2) {
            int *t = cand; cand = withb; withb = t;
            size = m;
            ans |= 1 << b;
        }
    }
    long long kept = size;
    printf("%d %lld\n", ans, kept * (kept - 1) / 2);
    free(cand);
    free(withb);
    return 0;
}
