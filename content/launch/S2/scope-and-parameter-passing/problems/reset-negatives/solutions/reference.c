#include <stdio.h>

static int a[50000];

/* a points to the caller's boxes. Only a value below 0 changes; 0 is not negative. */
int reset_negatives(int *a, int n) {
    int count = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] < 0) {
            a[i] = 0;
            count++;
        }
    }
    return count;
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
