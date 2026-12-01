#include <stdio.h>
#include <stdlib.h>

/* a, b: clean lists of free slots [l, r) as flat arrays (a[2k], a[2k + 1]).
   Writes the common slots into res (flat) and returns how many there are. */
int common_slots(const long long* a, int n, const long long* b, int m, long long* res) {
    int i = 0, j = 0, k = 0;
    while (i < n && j < m) {
        long long lo = a[2 * i] > b[2 * j] ? a[2 * i] : b[2 * j];
        long long hi = a[2 * i + 1] < b[2 * j + 1] ? a[2 * i + 1] : b[2 * j + 1];
        if (lo < hi) {
            /* a real common slot; lo == hi would be empty */
            res[2 * k] = lo;
            res[2 * k + 1] = hi;
            k++;
        }
        /* move past the slot that ends first */
        if (a[2 * i + 1] < b[2 * j + 1]) i++;
        else j++;
    }
    return k;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    long long* a = (long long*)malloc(sizeof(long long) * 80002);
    long long* b = (long long*)malloc(sizeof(long long) * 80002);
    long long* res = (long long*)malloc(sizeof(long long) * 160004);
    while (t--) {
        int n, m;
        scanf("%d %d", &n, &m);
        for (int i = 0; i < 2 * n; i++) scanf("%lld", &a[i]);
        for (int i = 0; i < 2 * m; i++) scanf("%lld", &b[i]);
        int k = common_slots(a, n, b, m, res);
        printf("%d\n", k);
        for (int i = 0; i < k; i++) printf("%lld %lld\n", res[2 * i], res[2 * i + 1]);
    }
    free(a);
    free(b);
    free(res);
    return 0;
}
