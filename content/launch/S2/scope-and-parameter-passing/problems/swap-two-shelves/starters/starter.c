#include <stdio.h>

static int a[30000];

/* Exchange the counts in box i and box j (0-based) of the caller's array a. */
void swap_at(int *a, int i, int j) {
    /* TODO: your code here */
}

int main(void) {
    int n, q;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    scanf("%d", &q);
    while (q--) {
        int i, j;
        scanf("%d %d", &i, &j);
        swap_at(a, i - 1, j - 1);
    }
    for (int i = 0; i < n; i++) {
        if (i > 0) putchar(' ');
        printf("%d", a[i]);
    }
    putchar('\n');
    return 0;
}
