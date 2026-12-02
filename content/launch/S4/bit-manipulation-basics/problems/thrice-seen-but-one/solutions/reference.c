#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    /* u[i] is a[i] as its 64-bit two's-complement pattern */
    unsigned long long *u = malloc(sizeof(unsigned long long) * (size_t)n);
    for (int i = 0; i < n; i++) {
        long long x;
        scanf("%lld", &x);
        u[i] = (unsigned long long)x;
    }
    unsigned long long ans = 0;
    for (int b = 0; b < 64; b++) {   /* bits are numbered from 0, the lowest bit */
        int cnt = 0;
        for (int i = 0; i < n; i++) cnt += (int)((u[i] >> b) & 1ULL);
        if (cnt % 3 == 1) ans |= 1ULL << b;
    }
    printf("%lld\n", (long long)ans);
    free(u);
    return 0;
}
