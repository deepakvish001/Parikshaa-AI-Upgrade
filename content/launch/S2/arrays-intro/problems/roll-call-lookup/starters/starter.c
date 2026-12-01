#include <stdio.h>

static int a[50000];

/* Return the mark of roll number r. Rolls start at 1, boxes of a start at 0. */
int mark_of(const int *a, int r) {
    /* TODO: your code here */
    return 0;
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
