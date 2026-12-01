#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);   /* requested rooms */
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    long long moves = 0;
    /* TODO: the fewest pushes so that no 2 students share a room */
    printf("%lld\n", moves);
    free(a);
    return 0;
}
