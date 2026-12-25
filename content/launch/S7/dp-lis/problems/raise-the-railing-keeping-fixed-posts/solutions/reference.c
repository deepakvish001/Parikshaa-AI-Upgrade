#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* The smallest number of posts to recut, or -1. */
int fewest_recuts(int n, int g, const int* a, const int* f) {
    static long long ends[100005];
    long long low = -1000000000000000000LL;
    int kept = 0, start = 0;
    for (int i = 0; i <= n; i++) {
        if (i < n && !f[i]) continue;
        long long here = i < n ? a[i] - (long long)i * g : 1000000000000000000LL;
        if (here < low) return -1;
        int size = 0;
        for (int j = start; j < i; j++) {
            long long x = a[j] - (long long)j * g;
            if (x < low || x > here) continue;
            int lo = 0, hi = size;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (ends[mid] <= x) lo = mid + 1;
                else hi = mid;
            }
            ends[lo] = x;
            if (lo == size) size++;
        }
        kept += size + (i < n ? 1 : 0);
        low = here;
        start = i + 1;
    }
    return n - kept;
}

int main(void) {
    int n, g;
    static int a[100005], f[100005];
    if (scanf("%d %d", &n, &g) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i++) scanf("%d", &f[i]);
    printf("%d\n", fewest_recuts(n, g, a, f));
    return 0;
}
