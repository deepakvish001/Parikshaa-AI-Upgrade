#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, x;
    if (scanf("%d %d", &n, &x) != 2) return 0;
    int *a = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    long long pairs = 0;
    /* TODO: count the pairs i < j with (a[i] ^ a[j]) == x */
    printf("%lld\n", pairs);
    free(a);
    return 0;
}
