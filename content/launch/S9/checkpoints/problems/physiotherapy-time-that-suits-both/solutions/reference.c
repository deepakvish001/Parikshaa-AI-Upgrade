#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int l, r; } Period;
static int by_start(const void* x, const void* y) { return ((const Period*)x)->l - ((const Period*)y)->l; }

/* Write the number of useful blocks into *blocks and the earliest start into *earliest. */
void shared_slots(int k, int n, Period* a, int m, Period* b, int* blocks, int* earliest) {
    qsort(a, n, sizeof(Period), by_start);
    qsort(b, m, sizeof(Period), by_start);
    int i = 0, j = 0;
    *blocks = 0;
    *earliest = -1;
    while (i < n && j < m) {
        int start = a[i].l > b[j].l ? a[i].l : b[j].l;
        int end = a[i].r < b[j].r ? a[i].r : b[j].r;
        if (end - start >= k) {
            (*blocks)++;
            if (*earliest < 0) *earliest = start;
        }
        if (a[i].r < b[j].r) i++;
        else j++;
    }
}

int main(void) {
    int n, m, k, blocks, earliest;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    Period* a = (Period*)malloc(n * sizeof(Period));
    Period* b = (Period*)malloc(m * sizeof(Period));
    for (int i = 0; i < n; i++) scanf("%d %d", &a[i].l, &a[i].r);
    for (int i = 0; i < m; i++) scanf("%d %d", &b[i].l, &b[i].r);
    shared_slots(k, n, a, m, b, &blocks, &earliest);
    printf("%d %d\n", blocks, earliest);
    free(a);
    free(b);
    return 0;
}
