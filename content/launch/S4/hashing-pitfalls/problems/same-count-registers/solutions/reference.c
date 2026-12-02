#include <stdio.h>
#include <stdlib.h>

static int cmp_int(const void* p, const void* q) {
    int x = *(const int*)p, y = *(const int*)q;
    return (x > y) - (x < y);
}

int main(void) {
    int n, m;
    if (scanf("%d", &n) != 1) return 0;
    int* a = malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    scanf("%d", &m);
    int* b = malloc(sizeof(int) * m);
    for (int i = 0; i < m; i++) scanf("%d", &b[i]);
    /* C has no map: sort both registers, then walk them together from the smallest value up. */
    qsort(a, n, sizeof(int), cmp_int);
    qsort(b, m, sizeof(int), cmp_int);
    int i = 0, j = 0;
    while (i < n || j < m) {
        int x;
        if (j >= m || (i < n && a[i] < b[j])) x = a[i];
        else x = b[j];
        int ca = 0, cb = 0;
        while (i < n && a[i] == x) { ca++; i++; }
        while (j < m && b[j] == x) { cb++; j++; }
        if (ca != cb) {
            printf("NO %d\n", x);
            return 0;
        }
    }
    printf("YES\n");
    return 0;
}
