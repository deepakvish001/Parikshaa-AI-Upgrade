#include <stdio.h>
#include <stdlib.h>

/* C has no ready-made hash set, so this version sorts a copy of the rooms and answers
   "is room x + 1 taken?" with a binary search: O(log n) per student. */
static int a[100000], b[100000];

static int cmp_int(const void *p, const void *q) {
    int x = *(const int *)p, y = *(const int *)q;
    return (x > y) - (x < y);
}

static int present(int n, int v) {
    int lo = 0, hi = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (b[mid] == v) return 1;
        if (b[mid] < v) lo = mid + 1;
        else hi = mid - 1;
    }
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) {
        scanf("%d", &a[i]);
        b[i] = a[i];
    }
    qsort(b, n, sizeof(int), cmp_int);
    int count = 0;
    for (int i = 0; i < n; i++)
        if (present(n, a[i] + 1)) count++;  /* every student, repeats included */
    printf("%d\n", count);
    return 0;
}
