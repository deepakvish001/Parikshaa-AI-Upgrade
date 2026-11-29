#include <stdio.h>

static int a[100000];

/* Both ends belong to the range, so both tests use <=, joined with &&. */
int count_in_range(const int *a, int n, int lo, int hi) {
    int count = 0;
    for (int i = 0; i < n; i++) {
        if (lo <= a[i] && a[i] <= hi) count++;
    }
    return count;
}

int main(void) {
    int n, lo, hi;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    scanf("%d %d", &lo, &hi);
    printf("%d\n", count_in_range(a, n, lo, hi));
    return 0;
}
