#include <stdio.h>
#include <stdlib.h>

static int cmp_int(const void *p, const void *q) {
    int x = *(const int *)p, y = *(const int *)q;
    return (x > y) - (x < y);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *a = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    qsort(a, (size_t)n, sizeof(int), cmp_int);   /* the best pair is next to each other */
    int best = (1 << 30) - 1;
    for (int i = 1; i < n; i++) {
        int x = a[i - 1] ^ a[i];
        if (x < best) best = x;
    }
    printf("%d\n", best);
    free(a);
    return 0;
}
