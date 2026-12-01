#include <stdio.h>

static long long sq[100000];

/* Box i is block i + 1, which has (i + 1) * (i + 1) students, so the boxes are long long. */
void fill_squares(long long *sq, int n) {
    for (int i = 0; i < n; i++) {
        long long side = i + 1;
        sq[i] = side * side;
    }
}

/* Block k (counted from 1) lives in box k - 1. */
long long kth_square(const long long *sq, int k) {
    return sq[k - 1];
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    fill_squares(sq, n);
    for (int p = 0; p < q; p++) {
        int k;
        scanf("%d", &k);
        printf("%lld\n", kth_square(sq, k));
    }
    return 0;
}
