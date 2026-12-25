#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long least_loss(int s, const int* x, const int* r, int n) {
    static long long at[1005], rate[1005], pre[1006], left[1005], right[1005], belowLeft[1005], belowRight[1005];
    int m = n + 1, k = 0;
    while (k < n && x[k] < s) k++;
    for (int i = 0; i < m; i++) {
        at[i] = i < k ? x[i] : i == k ? s : x[i - 1];
        rate[i] = i < k ? r[i] : i == k ? 0 : r[i - 1];
        pre[i + 1] = pre[i] + rate[i];
    }
    long long total = pre[m], big = 1LL << 60;
    for (int j = 0; j < m; j++) left[j] = right[j] = big;
    for (int i = k; i >= 0; i--) {
        for (int j = 0; j < m; j++) {
            belowLeft[j] = left[j];
            belowRight[j] = right[j];
            left[j] = right[j] = big;
        }
        for (int j = k; j < m; j++) {
            if (i == k && j == k) {
                left[j] = right[j] = 0;
                continue;
            }
            if (i < k) {
                long long out = total - pre[j + 1] + pre[i + 1];
                long long a = belowLeft[j] + 2 * (at[i + 1] - at[i]) * out;
                long long b = belowRight[j] + 2 * (at[j] - at[i]) * out;
                left[j] = a < b ? a : b;
            }
            if (j > k) {
                long long out = total - pre[j] + pre[i];
                long long a = right[j - 1] + (at[j] - at[j - 1]) * out;
                long long b = left[j - 1] + (at[j] - at[i]) * out;
                right[j] = a < b ? a : b;
            }
        }
    }
    return left[m - 1] < right[m - 1] ? left[m - 1] : right[m - 1];
}

int main(void) {
    static int x[1005], r[1005];
    int n, s;
    if (scanf("%d %d", &n, &s) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &x[i]);
    for (int i = 0; i < n; i++) scanf("%d", &r[i]);
    printf("%lld\n", least_loss(s, x, r, n));
    return 0;
}
