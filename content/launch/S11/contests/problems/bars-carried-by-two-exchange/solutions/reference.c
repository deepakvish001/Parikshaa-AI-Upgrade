#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a has n weights. Rearrange a in place into the lightest-front row. */
static int by_value(const void* p, const void* q) {
    int x = *(const int*)p, y = *(const int*)q;
    return (x > y) - (x < y);
}
void lightest_row(int n, int limit, int* a) {
    int low = a[0];
    for (int i = 1; i < n; i++)
        if (a[i] < low) low = a[i];
    int* movable = (int*)malloc(n * sizeof(int));
    int count = 0;
    for (int i = 0; i < n; i++)
        if (a[i] <= limit - low) movable[count++] = a[i];
    qsort(movable, count, sizeof(int), by_value);
    int used = 0;
    for (int i = 0; i < n; i++)
        if (a[i] <= limit - low) a[i] = movable[used++];
    free(movable);
}

int main(void) {
    int n, limit;
    if (scanf("%d %d", &n, &limit) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    lightest_row(n, limit, a);
    for (int i = 0; i < n; i++) printf("%d%c", a[i], i + 1 < n ? ' ' : '\n');
    free(a);
    return 0;
}
