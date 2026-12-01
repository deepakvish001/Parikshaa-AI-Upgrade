#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);   /* a[i]: the longest jump from stone i (0-based) */
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    long long jumps = 0;
    /* TODO: the fewest jumps from the first stone to the last one, or -1 */
    printf("%lld\n", jumps);
    free(a);
    return 0;
}
