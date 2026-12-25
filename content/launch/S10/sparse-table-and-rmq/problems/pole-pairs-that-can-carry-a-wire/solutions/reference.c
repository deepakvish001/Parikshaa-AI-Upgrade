#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int blocks[17][50000];

static int at_least(int lo, int hi, int need) {
    int found = 0;
    while (lo < hi) {
        int k = 31 - __builtin_clz((unsigned)(hi - lo));
        if (lo != 0 && __builtin_ctz((unsigned)lo) < k) k = __builtin_ctz((unsigned)lo);
        int a = lo, b = lo + (1 << k);
        while (a < b) {
            int mid = (a + b) / 2;
            if (blocks[k][mid] < need) a = mid + 1;
            else b = mid;
        }
        found += lo + (1 << k) - a;
        lo += 1 << k;
    }
    return found;
}

/* Return the number of pairs l < r with h[l] + h[r] >= the largest height in h[l..r]. */
long long wire_pairs(int n, const int* h) {
    static int before[50000], after[50000], stack[50000];
    for (int i = 0; i < n; i++) blocks[0][i] = h[i];
    for (int k = 1, width = 1; width < n; k++, width *= 2)
        for (int s = 0; s < n; s += 2 * width) {
            int mid = s + width < n ? s + width : n;
            int end = s + 2 * width < n ? s + 2 * width : n;
            int i = s, j = mid;
            for (int at = s; at < end; at++)
                blocks[k][at] = j >= end || (i < mid && blocks[k - 1][i] <= blocks[k - 1][j]) ? blocks[k - 1][i++] : blocks[k - 1][j++];
        }
    int size = 0;
    for (int i = 0; i < n; i++) {
        before[i] = -1;
        after[i] = n;
        while (size > 0 && h[stack[size - 1]] < h[i]) after[stack[--size]] = i;
        if (size > 0) before[i] = stack[size - 1];
        stack[size++] = i;
    }
    long long total = 0;
    for (int m = 0; m < n; m++) {
        int a = before[m], b = after[m];
        int left = m - a - 1, right = b - m - 1;
        total += left + right;
        if (left <= right) {
            for (int l = a + 1; l < m; l++) total += at_least(m + 1, b, h[m] - h[l]);
        } else {
            for (int r = m + 1; r < b; r++) total += at_least(a + 1, m, h[m] - h[r]);
        }
    }
    return total;
}

int main(void) {
    static int h[50000];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    printf("%lld\n", wire_pairs(n, h));
    return 0;
}
