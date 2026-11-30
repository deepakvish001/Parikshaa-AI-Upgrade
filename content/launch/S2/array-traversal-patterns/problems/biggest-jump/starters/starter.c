#include <stdio.h>

static long long a[100000];

/* Return the biggest jump between two neighbours: the size of a[i] - a[i - 1], up or down.
   Think about how big one jump can get. */
long long biggest_jump(const long long *a, int n) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", biggest_jump(a, n));
    return 0;
}
