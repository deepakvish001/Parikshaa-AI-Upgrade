#include <stdio.h>

static long long a[5000];

/* Return the index of the largest value in a[i ..], the first one on a tie. Use recursion (no loop).
   Base case: i == n - 1, only a[i] is left. Recursive case: compare a[i] with the best of a[i + 1 ..]. */
int best_index_from(const long long *a, int n, int i) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int k = 0; k < n; k++) scanf("%lld", &a[k]);
    int idx = best_index_from(a, n, 0);
    printf("%lld %d\n", a[idx], idx);
    return 0;
}
