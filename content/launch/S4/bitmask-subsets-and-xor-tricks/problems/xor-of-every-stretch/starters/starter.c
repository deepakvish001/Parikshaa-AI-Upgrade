#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        long long *a = malloc(sizeof(long long) * (size_t)n);
        for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
        long long s1 = 0, s2 = 0;
        /* TODO: s1 = XOR of the checksums of all stretches, s2 = XOR of a[i] ^ a[j] over pairs */
        printf("%lld %lld\n", s1, s2);
        free(a);
    }
    return 0;
}
