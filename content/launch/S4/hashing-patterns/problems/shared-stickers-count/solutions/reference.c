#include <stdio.h>
#include <stdlib.h>

/* Sort both lists, then walk them together like a merge. On equal ids, 1 page is made and
   both stickers are used, so both pointers move. Otherwise the smaller id has no partner left
   on the other side, so only its pointer moves. */
static long long a[100000], b[100000];

static int cmp(const void *x, const void *y) {
    long long p = *(const long long *)x, q = *(const long long *)y;
    return (p > q) - (p < q);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    for (int j = 0; j < m; j++) scanf("%lld", &b[j]);
    qsort(a, n, sizeof(long long), cmp);
    qsort(b, m, sizeof(long long), cmp);
    int i = 0, j = 0, pages = 0;
    while (i < n && j < m) {
        if (a[i] == b[j]) {
            pages++;
            i++;
            j++;
        } else if (a[i] < b[j]) {
            i++;
        } else {
            j++;
        }
    }
    printf("%d\n", pages);
    return 0;
}
