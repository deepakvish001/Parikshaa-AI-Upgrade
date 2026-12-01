#include <stdio.h>

static long long p[200000];

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    long long total = 0; /* up to 2 * 10^14 in size, so long long */
    for (int i = 0; i < n; i++) {
        scanf("%lld", &p[i]);
        total += p[i];
    }
    /* The m = n - k cards left on the table form 1 block; find the block with the smallest sum. */
    int m = n - k;
    long long win = 0;
    for (int i = 0; i < m; i++) win += p[i];
    long long low = win;
    for (int i = m; i < n; i++) {
        win += p[i] - p[i - m];
        if (win < low) low = win;
    }
    printf("%lld\n", total - low);
    return 0;
}
