#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int prv[8005], nxt_[8005], left_ = 1, right_ = 0;
static long long cost_ = 0, old_[8005], now_[8005];
static void slide(int l, int r) {
    while (left_ > l) { left_--; if (nxt_[left_] <= right_) cost_ += nxt_[left_] - left_; }
    while (right_ < r) { right_++; if (prv[right_] >= left_) cost_ += right_ - prv[right_]; }
    while (left_ < l) { if (nxt_[left_] <= right_) cost_ -= nxt_[left_] - left_; left_++; }
    while (right_ > r) { if (prv[right_] >= left_) cost_ -= right_ - prv[right_]; right_--; }
}
static void fill_layer(int lo, int hi, int first, int last) {
    if (lo > hi) return;
    int mid = (lo + hi) / 2, at = first;
    long long best = 1000000000000000000LL;
    for (int j = first; j <= (last < mid - 1 ? last : mid - 1); j++) {
        slide(j + 1, mid);
        if (old_[j] + cost_ < best) {
            best = old_[j] + cost_;
            at = j;
        }
    }
    now_[mid] = best;
    fill_layer(lo, mid - 1, first, at);
    fill_layer(mid + 1, hi, at, last);
}
long long min_rent(int n, int k, const int* col) {
    static int seen[8005];
    for (int i = 0; i <= n + 1; i++) {
        prv[i] = 0;
        nxt_[i] = n + 1;
    }
    old_[0] = 0;
    for (int i = 1; i <= n; i++) {
        int p = seen[col[i - 1]];
        prv[i] = p;
        if (p) nxt_[p] = i;
        seen[col[i - 1]] = i;
        old_[i] = old_[i - 1] + (p ? i - p : 0);
    }
    for (int day = 2; day <= k; day++) {
        fill_layer(day, n, day - 1, n - 1);
        for (int i = day; i <= n; i++) old_[i] = now_[i];
    }
    return old_[n];
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* col = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &col[i]);
    printf("%lld\n", min_rent(n, k, col));
    free(col);
    return 0;
}
