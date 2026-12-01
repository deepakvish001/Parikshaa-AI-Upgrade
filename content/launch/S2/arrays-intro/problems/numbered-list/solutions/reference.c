#include <stdio.h>

static int a[40000];

/* Box i holds item number i + 1: people count from 1, boxes from 0. */
void print_numbered(const int *a, int n) {
    for (int i = 0; i < n; i++) {
        printf("%d: %d\n", i + 1, a[i]);
    }
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    print_numbered(a, n);
    return 0;
}
