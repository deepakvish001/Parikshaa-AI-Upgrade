#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *c = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &c[i]);
    long long removed = 0;
    /* TODO: the fewest sweets to take out so that no 2 kinds left have the same count */
    printf("%lld\n", removed);
    free(c);
    return 0;
}
