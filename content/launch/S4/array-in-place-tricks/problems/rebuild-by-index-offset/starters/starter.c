#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);   /* a[i] = the seat the student in seat i moves to */
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    /* TODO: turn a into b, where b[i] = a[a[i]], and print it on 1 line */
    printf("\n");
    free(a);
    return 0;
}
