#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);   /* a[i] = the ward of trip i + 1, in 1..n */
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    /* TODO: count the trips of every ward 1..n and print the n counts on 1 line */
    printf("\n");
    free(a);
    return 0;
}
