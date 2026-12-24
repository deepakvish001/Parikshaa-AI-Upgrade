#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return x < y ? -1 : x > y;
}

/* Returns the number of pots and writes the smallest total cost. */
int best_display(int n, const int* s, const int* c, long long* total) {
    static int sizes[100005], len[100005];
    static long long cost[100005];
    for (int i = 0; i < n; i++) sizes[i] = s[i];
    qsort(sizes, n, sizeof(int), by_value);
    int m = 0;
    for (int i = 0; i < n; i++)
        if (m == 0 || sizes[m - 1] != sizes[i]) sizes[m++] = sizes[i];
    int best_len = 0;
    long long best_cost = 0;
    for (int i = 0; i < n; i++) {
        int lo = 0, hi = m;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (sizes[mid] < s[i]) lo = mid + 1;
            else hi = mid;
        }
        int length = 0;
        long long paid = 0;
        for (int k = lo; k > 0; k &= k - 1)
            if (len[k] > length || (len[k] == length && cost[k] < paid)) {
                length = len[k];
                paid = cost[k];
            }
        length++;
        paid += c[i];
        if (length > best_len || (length == best_len && paid < best_cost)) {
            best_len = length;
            best_cost = paid;
        }
        for (int k = lo + 1; k <= m; k += k & -k)
            if (length > len[k] || (length == len[k] && paid < cost[k])) {
                len[k] = length;
                cost[k] = paid;
            }
    }
    *total = best_cost;
    return best_len;
}

int main(void) {
    int n;
    static int s[100005], c[100005];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &s[i]);
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    long long total;
    int count = best_display(n, s, c, &total);
    printf("%d %lld\n", count, total);
    return 0;
}
