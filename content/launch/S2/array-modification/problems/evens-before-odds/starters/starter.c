#include <stdio.h>

static int a[100000], b[100000];

/* Fill b: every even value of a in its old order, then every odd value in its old order.
   main prints b. */
void evens_first(const int *a, int n, int *b) {
    /* TODO: your code here */
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    evens_first(a, n, b);
    for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", b[i]);
    printf("\n");
    return 0;
}
