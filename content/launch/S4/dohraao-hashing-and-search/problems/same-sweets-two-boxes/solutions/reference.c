#include <stdio.h>
#include <stdlib.h>

/* C has no built-in hash map, so we sort both boxes and walk them side by side. */
static int a[50000], b[50000];

static int cmp_int(const void *x, const void *y) {
    int p = *(const int *)x, q = *(const int *)y;
    return (p > q) - (p < q);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int j = 0; j < m; j++) scanf("%d", &b[j]);
    qsort(a, n, sizeof(int), cmp_int);
    qsort(b, m, sizeof(int), cmp_int);
    /* At the first place k where the sorted boxes differ, the smaller of the 2 codes is the smallest
       code whose counts differ. If one box runs out first, the other box's next code is that code. */
    int k = 0;
    while (k < n && k < m && a[k] == b[k]) k++;
    if (k == n && k == m) {
        printf("YES\n");
    } else if (k == n) {
        printf("NO %d\n", b[k]);
    } else if (k == m) {
        printf("NO %d\n", a[k]);
    } else {
        printf("NO %d\n", a[k] < b[k] ? a[k] : b[k]);
    }
    return 0;
}
