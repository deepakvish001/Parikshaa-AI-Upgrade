#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* s[i] and x[i] are the sum and XOR of badges i and i+1 (0-indexed). Returns the count. */
long long count_lines(int n, const int* s, const int* x) {
    const int mask = (1 << 30) - 1;
    int prefix = 0, fixedBits = 0, value = 0;
    for (int i = 0; i + 1 < n; i++) {
        if (s[i] < x[i] || (s[i] - x[i]) % 2 != 0) return 0;
        int both = (s[i] - x[i]) / 2;
        if (both & x[i]) return 0;
        int known = mask & ~x[i];
        int want = (both ^ prefix) & known;
        if ((want ^ value) & fixedBits & known) return 0;
        fixedBits |= known;
        value |= want;
        prefix ^= x[i];
    }
    return 1LL << (30 - __builtin_popcount(fixedBits));
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* s = (int*)malloc(sizeof(int) * n);
    int* x = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n - 1; i++) scanf("%d", &s[i]);
    for (int i = 0; i < n - 1; i++) scanf("%d", &x[i]);
    printf("%lld\n", count_lines(n, s, x));
    free(s);
    free(x);
    return 0;
}
