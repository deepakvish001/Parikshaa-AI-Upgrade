#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    long long t;
    if (scanf("%d %lld", &n, &t) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    long long jodis = 0;
    /* TODO: count the different pairs of numbers {u, v}, u <= v, with u + v = t */
    printf("%lld\n", jodis);
    free(a);
    return 0;
}
