#include <stdio.h>

static int a[100000];

/* Return how many entries x of a satisfy lo <= x <= hi. */
int count_in_range(const int *a, int n, int lo, int hi) {
    int count = 0;
    /* TODO: your code here */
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
