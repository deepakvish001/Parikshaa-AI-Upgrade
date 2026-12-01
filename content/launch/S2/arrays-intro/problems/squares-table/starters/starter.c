#include <stdio.h>

static long long sq[100000];

/* Fill every box i with the number of students in block i + 1, that is (i + 1) * (i + 1). */
void fill_squares(long long *sq, int n) {
    /* TODO: your code here */
}

/* Return the number of students in block k (k is counted from 1), read from sq. */
long long kth_square(const long long *sq, int k) {
    /* TODO: your code here */
    return 0;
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
