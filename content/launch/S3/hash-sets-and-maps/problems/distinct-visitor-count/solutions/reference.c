#include <stdio.h>
#include <stdlib.h>

/* C has no hash set, so this one sorts instead: after a sort, equal ids sit next to each
   other, and every place where the id changes starts a new visitor. O(n log n). */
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
    int count = 1;
    for (int i = 1; i < n; i++)
        if (a[i] != a[i - 1]) count++;
    printf("%d\n", count);
    free(a);
    return 0;
}
