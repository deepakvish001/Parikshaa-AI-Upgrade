#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int size_ = 1;
static long long top_[1 << 19], add_[1 << 19];

static void climb(int p) {
    for (p /= 2; p > 0; p /= 2) top_[p] = (top_[2 * p] > top_[2 * p + 1] ? top_[2 * p] : top_[2 * p + 1]) + add_[p];
}

static void range_add(int left, int right, long long v) {
    int l = left + size_, r = right + size_;
    int first = l, last = r - 1;
    for (; l < r; l /= 2, r /= 2) {
        if (l & 1) { top_[l] += v; add_[l] += v; l++; }
        if (r & 1) { --r; top_[r] += v; add_[r] += v; }
    }
    climb(first);
    climb(last);
}

static long long range_max(int left, int right) {
    int l = left + size_, r = right - 1 + size_;
    long long a = top_[l], b = top_[r];
    while (l / 2 != r / 2) {
        if (!(l & 1) && top_[l + 1] > a) a = top_[l + 1];
        if ((r & 1) && top_[r - 1] > b) b = top_[r - 1];
        l /= 2;
        r /= 2;
        a += add_[l];
        b += add_[r];
    }
    long long res = a > b ? a : b;
    for (l /= 2; l > 0; l /= 2) res += add_[l];
    return res;
}

/* c holds the kitchens of the orders, from the first order. Returns the profit. */
long long best_profit(int n, int k, int longest, long long bonus, long long fee, const int* c) {
    while (size_ < n) size_ *= 2;
    for (int p = 0; p < 2 * size_; p++) top_[p] = -(1LL << 60), add_[p] = 0;
    int* count = calloc(n + 1, sizeof(int));
    int* start = calloc(n + 2, sizeof(int));
    int* used = calloc(n + 1, sizeof(int));
    int* place = calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) count[c[i]]++;
    for (int x = 1; x <= n; x++) start[x + 1] = start[x] + count[x];
    long long* best = calloc(n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) {
        top_[size_ + i - 1] = best[i - 1];
        climb(size_ + i - 1);
        int x = c[i - 1];
        int* where = place + start[x];
        where[used[x]++] = i;
        int m = used[x];
        if (m >= k) range_add(m > k ? where[m - k - 1] : 0, where[m - k], bonus);
        if (m > k) range_add(m > k + 1 ? where[m - k - 2] : 0, where[m - k - 1], -bonus);
        int from = i - longest > 0 ? i - longest : 0;
        best[i] = range_max(from, i) - fee;
    }
    long long answer = best[n];
    free(count);
    free(start);
    free(used);
    free(place);
    free(best);
    return answer;
}

int main(void) {
    int n, k, longest;
    long long bonus, fee;
    if (scanf("%d %d %d %lld %lld", &n, &k, &longest, &bonus, &fee) != 5) return 0;
    int* c = malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    printf("%lld\n", best_profit(n, k, longest, bonus, fee, c));
    return 0;
}
