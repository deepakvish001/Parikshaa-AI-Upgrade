#include <stdio.h>

static int a[100000];
static int cnt[1000001]; /* a global array starts full of zeros */
static int ks[50];
static int answers[50];

/* For every query k in ks, write the k-th smallest value of a (with repeats) into out. */
void kth_smallest_values(const int *a, int n, const int *ks, int q, int *out) {
    for (int j = 0; j < q; j++) out[j] = 0;
    /* TODO: your code here */
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int j = 0; j < q; j++) scanf("%d", &ks[j]);
    kth_smallest_values(a, n, ks, q, answers);
    for (int j = 0; j < q; j++) printf("%d\n", answers[j]);
    return 0;
}
