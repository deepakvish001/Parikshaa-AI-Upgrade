#include <stdio.h>
#include <stdlib.h>

/* Iterative on purpose: the chain can be 10^5 runners long. The recursive form
   relay_total(i) = v[i] + relay_total(next[i]) is the same sum; a loop needs no stack. */
long long relay_total(int start, const long long *v, const int *nx) {
    long long total = 0;
    int i = start;
    while (i != 0) {
        total += v[i];
        i = nx[i];
    }
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *v = malloc(sizeof(long long) * (n + 1));
    int *nx = malloc(sizeof(int) * (n + 1));
    for (int i = 1; i <= n; i++) scanf("%lld", &v[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &nx[i]);
    printf("%lld\n", relay_total(1, v, nx));
    free(v);
    free(nx);
    return 0;
}
