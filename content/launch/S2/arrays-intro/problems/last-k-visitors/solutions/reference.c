#include <stdio.h>

static int a[50000], r[50000];

/* The last k boxes are a[n - k], ..., a[n - 1]. Copy them into r in this order. */
void last_k(const int *a, int n, int k, int *r) {
    for (int j = 0; j < k; j++) {
        r[j] = a[n - k + j];
    }
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    last_k(a, n, k, r);
    for (int j = 0; j < k; j++) {
        if (j > 0) putchar(' ');
        printf("%d", r[j]);
    }
    putchar('\n');
    return 0;
}
