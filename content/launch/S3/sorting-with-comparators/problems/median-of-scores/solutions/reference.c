#include <stdio.h>
#include <stdlib.h>

/* Ascending: (x > y) - (x < y) is negative when x < y, with no subtraction of the values. */
static int asc(const void *p, const void *q) {
    int x = *(const int *)p, y = *(const int *)q;
    return (x > y) - (x < y);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *a = malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++)
        if (scanf("%d", &a[i]) != 1) return 0;
    qsort(a, n, sizeof(int), asc);
    printf("%d\n", a[n / 2]);
    free(a);
    return 0;
}
