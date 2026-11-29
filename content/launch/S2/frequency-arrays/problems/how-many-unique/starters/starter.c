#include <stdio.h>

static int a[100000];
static int cnt[1000001]; /* a global array starts full of zeros */

struct counts {
    int distinct;
    int once;
};

/* Return how many different values are in a, and how many values appear exactly once. */
struct counts unique_counts(const int *a, int n) {
    struct counts r;
    r.distinct = 0;
    r.once = 0;
    /* TODO: your code here */
    return r;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    struct counts r = unique_counts(a, n);
    printf("%d %d\n", r.distinct, r.once);
    return 0;
}
