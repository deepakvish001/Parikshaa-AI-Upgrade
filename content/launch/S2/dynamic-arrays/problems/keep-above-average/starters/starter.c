#include <stdio.h>

static long long v[100000], above[100000];

/* Copy the values of v strictly above the average into above, in order. Return how many.
   Tip: compare x * n with the total instead of dividing. */
int above_average(const long long *v, int n, long long *above) {
    int k = 0;
    /* TODO: your code here */
    return k;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &v[i]);
    int k = above_average(v, n, above);
    printf("%d\n", k);
    for (int i = 0; i < k; i++) {
        if (i > 0) putchar(' ');
        printf("%lld", above[i]);
    }
    putchar('\n');
    return 0;
}
