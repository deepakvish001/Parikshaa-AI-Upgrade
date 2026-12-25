#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a has the n trays in order. Return the number of stretches Gauri wins. */
long long good_stretches(int n, const int* a) {
    int* seen = (int*)calloc(1 << 20, sizeof(int));
    seen[0] = 1;
    int prefix = 0, run = 0;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        prefix ^= a[i];
        run = a[i] == 1 ? run + 1 : 0;
        total += i + 1 - seen[prefix] - run % 2;
        seen[prefix]++;
    }
    free(seen);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", good_stretches(n, a));
    free(a);
    return 0;
}
