#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the k-th smallest price of a mirror piece, or -1. */
long long kth_cheapest(const char* s, const int* price, long long k) {
    int n = strlen(s), size = 2 * n + 1;
    long long* pre = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + price[s[i] - 'a'];
    char* t = (char*)malloc(size);
    for (int i = 0; i < size; i++) t[i] = (i % 2) ? s[i / 2] : '#';
    int* d = (int*)calloc(size, sizeof(int));
    int center = 0, right = 0;
    long long total = 0;
    for (int c = 0; c < size; c++) {
        int r = 0;
        if (c < right) {
            r = d[2 * center - c];
            if (right - c < r) r = right - c;
        }
        while (c - r - 1 >= 0 && c + r + 1 < size && t[c - r - 1] == t[c + r + 1]) r++;
        d[c] = r;
        if (c + r > right) { center = c; right = c + r; }
        total += (r + 1) / 2;
    }
    long long low = 1, high = pre[n];
    while (total >= k && low < high) {
        long long mid = (low + high) / 2, cheap = 0;
        for (int c = 0; c < size; c++) {
            int first = c / 2 + 1, last = (c + d[c]) / 2;
            if (first > last) continue;
            long long limit = (mid + pre[c - last] + pre[last]) / 2;
            int a = first, b = last + 1;
            while (a < b) {
                int m = (a + b) / 2;
                if (pre[m] <= limit) a = m + 1;
                else b = m;
            }
            cheap += a - first;
        }
        if (cheap >= k) high = mid;
        else low = mid + 1;
    }
    free(pre);
    free(t);
    free(d);
    return total < k ? -1 : low;
}

int main(void) {
    static char s[50005];
    int price[26];
    long long k;
    if (scanf("%50000s", s) != 1) return 0;
    for (int i = 0; i < 26; i++) scanf("%d", &price[i]);
    scanf("%lld", &k);
    printf("%lld\n", kth_cheapest(s, price, k));
    return 0;
}
