#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) {
            int k = i;
            if (j < k) k = j;
            if (n + 1 - i < k) k = n + 1 - i;
            if (n + 1 - j < k) k = n + 1 - j;
            int lo = k;
            int hi = n + 1 - k;
            int m = n - 2 * (k - 1);
            int s = n * n - m * m + 1;
            int v;
            if (i == lo) {
                v = s + (j - lo);
            } else if (j == hi) {
                v = s + (m - 1) + (i - lo);
            } else if (i == hi) {
                v = s + 2 * (m - 1) + (hi - j);
            } else {
                v = s + 3 * (m - 1) + (hi - i);
            }
            if (j > 1) putchar(' ');
            printf("%d", v);
        }
        putchar('\n');
    }
    return 0;
}
