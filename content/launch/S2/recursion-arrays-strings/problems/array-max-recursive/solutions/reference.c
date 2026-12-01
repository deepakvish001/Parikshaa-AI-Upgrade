#include <stdio.h>

static long long a[5000];

/* Index of the largest value in a[i ..]; on a tie, the first such index. */
int best_index_from(const long long *a, int n, int i) {
    /* Base case: only a[i] is left, so i is the answer. */
    if (i == n - 1) return i;
    /* Leap of faith: j is the first index of the largest value in a[i + 1 ..]. */
    int j = best_index_from(a, n, i + 1);
    /* >= keeps the earlier index i when a[i] ties with a[j]. */
    if (a[i] >= a[j]) return i;
    return j;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int k = 0; k < n; k++) scanf("%lld", &a[k]);
    int idx = best_index_from(a, n, 0);
    printf("%lld %d\n", a[idx], idx);
    return 0;
}
