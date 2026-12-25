#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the largest total of (gcd of the bag - C) over all bags. */
long long best_score(int n, int L, long long C, const int* a) {
    static long long table[18][100001];
    static int g[128], first[128], last[128];
    int size = 0;
    table[0][0] = 0;
    for (int i = 0; i < n; i++) {
        int lowest = i - L + 1, kept = 0;
        for (int j = 0; j < size; j++) {
            if (last[j] < lowest) continue;
            int x = g[j], y = a[i];
            while (y) {
                int r = x % y;
                x = y;
                y = r;
            }
            if (kept > 0 && g[kept - 1] == x) {
                last[kept - 1] = last[j];
            } else {
                int from = first[j] > lowest ? first[j] : lowest, to = last[j];
                g[kept] = x;
                first[kept] = from;
                last[kept] = to;
                kept++;
            }
        }
        if (kept > 0 && g[kept - 1] == a[i]) {
            last[kept - 1] = i;
        } else {
            g[kept] = a[i];
            first[kept] = i;
            last[kept] = i;
            kept++;
        }
        size = kept;
        long long top = 0;
        for (int j = 0; j < size; j++) {
            int level = 31 - __builtin_clz(last[j] - first[j] + 1);
            long long left = table[level][last[j]], right = table[level][first[j] + (1 << level) - 1];
            long long here = (left > right ? left : right) + g[j] - C;
            if (j == 0 || here > top) top = here;
        }
        int end = i + 1;
        table[0][end] = top;
        for (int level = 1; (1 << level) <= end + 1; level++) {
            long long left = table[level - 1][end], right = table[level - 1][end - (1 << (level - 1))];
            table[level][end] = left > right ? left : right;
        }
    }
    return table[0][n];
}

int main(void) {
    int n, L;
    long long C;
    if (scanf("%d %d %lld", &n, &L, &C) != 3) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", best_score(n, L, C, a));
    free(a);
    return 0;
}
