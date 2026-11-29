#include <stdio.h>
#include <stdlib.h>

static long long v[50000];
static int start[1001], fill[1000];
static long long packed[50000];

/* C has no growing list, so we count first: size of list r = how many x have x % k == r.
   Then each list gets its own stretch of packed: list r is packed[start[r] .. start[r + 1] - 1]. */
void group_by_remainder(const long long *v, int n, int k) {
    for (int r = 0; r <= k; r++) start[r] = 0;
    for (int i = 0; i < n; i++) start[v[i] % k + 1]++;
    for (int r = 0; r < k; r++) start[r + 1] += start[r];
    for (int r = 0; r < k; r++) fill[r] = start[r];
    for (int i = 0; i < n; i++) {
        int r = v[i] % k;
        packed[fill[r]] = v[i];
        fill[r]++;
    }
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &v[i]);
    group_by_remainder(v, n, k);
    for (int r = 0; r < k; r++) {
        printf("%d:", r);
        if (start[r] == start[r + 1]) printf(" -");
        for (int j = start[r]; j < start[r + 1]; j++) printf(" %lld", packed[j]);
        putchar('\n');
    }
    return 0;
}
