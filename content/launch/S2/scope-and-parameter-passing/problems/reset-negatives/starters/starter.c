#include <stdio.h>

static int a[50000];

/* Set every negative value of the caller's array a to 0. Return how many changed. */
int reset_negatives(int *a, int n) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int count = reset_negatives(a, n);
    printf("%d\n", count);
    for (int i = 0; i < n; i++) {
        if (i > 0) putchar(' ');
        printf("%d", a[i]);
    }
    putchar('\n');
    return 0;
}
