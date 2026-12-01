#include <stdio.h>

static long long v[100000], kept[100000];

/* Copy v (n values) into kept without the k-th, 2k-th, ... values. Return how many are kept. */
int skip_every_kth(const long long *v, int n, int k, long long *kept) {
    int m = 0;
    for (int i = 0; i < n; i++) {
        int pos = i + 1;
        if (pos % k == 0) continue;
        kept[m] = v[i];
        m++;
    }
    return m;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &v[i]);
    int m = skip_every_kth(v, n, k, kept);
    printf("%d\n", m);
    for (int i = 0; i < m; i++) {
        if (i > 0) putchar(' ');
        printf("%lld", kept[i]);
    }
    putchar('\n');
    return 0;
}
