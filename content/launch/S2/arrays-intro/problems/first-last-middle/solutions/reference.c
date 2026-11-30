#include <stdio.h>

static int a[100000];

/* The first box is always box 0. */
int first_mark(const int *a, int n) {
    return a[0];
}

/* An array of size n has boxes 0..n - 1, so the last box is n - 1. */
int last_mark(const int *a, int n) {
    return a[n - 1];
}

/* (n - 1) / 2: the exact middle for odd n, the left one of the two middle boxes for even n. */
int middle_mark(const int *a, int n) {
    int mid = (n - 1) / 2;
    return a[mid];
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        for (int i = 0; i < n; i++) scanf("%d", &a[i]);
        printf("%d %d %d\n", first_mark(a, n), last_mark(a, n), middle_mark(a, n));
    }
    return 0;
}
