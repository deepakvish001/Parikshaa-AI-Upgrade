#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    long long power;
    if (scanf("%d %lld", &n, &power) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    int best = -1;
    /* TODO: the most points Arjun can have when he stops */
    printf("%d\n", best);
    free(a);
    return 0;
}
