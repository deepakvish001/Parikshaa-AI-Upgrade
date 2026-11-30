#include <stdio.h>

static int a[100000], b[100000];

/* Fill b with the playlist after k hours (rotate a right by k). Do not change a.
   k can be much bigger than n. */
void rotate_right(const int *a, int n, int k, int *b) {
    /* TODO: your code here */
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    rotate_right(a, n, k, b);
    for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", b[i]);
    printf("\n");
    return 0;
}
