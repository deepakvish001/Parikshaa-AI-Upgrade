#include <stdio.h>

static int a[2000];

/* Return the 1-based position of the last reading equal to x, or -1 if x is not in a. */
int last_position(const int *a, int n, int x) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int k = 0; k < q; k++) {
        int x;
        scanf("%d", &x);
        printf("%d\n", last_position(a, n, x));
    }
    return 0;
}
