#include <stdio.h>

static int a[50000];

/* Roll numbers start at 1, boxes start at 0, so roll r lives in box r - 1. */
int mark_of(const int *a, int r) {
    return a[r - 1];
}

int main(void) {
    int n, q;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    scanf("%d", &q);
    while (q--) {
        int r;
        scanf("%d", &r);
        printf("%d\n", mark_of(a, r));
    }
    return 0;
}
