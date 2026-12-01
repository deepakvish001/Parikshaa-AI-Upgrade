#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, k, d;
    if (scanf("%d %d %d", &n, &k, &d) != 3) return 0;
    int *a = malloc(sizeof(int) * (size_t)n);   /* a[0..n-1]: song 1 is a[0] */
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    long long good = 0;   /* TODO: count the windows of k songs with exactly d different songs */
    printf("%lld\n", good);
    free(a);
    return 0;
}
