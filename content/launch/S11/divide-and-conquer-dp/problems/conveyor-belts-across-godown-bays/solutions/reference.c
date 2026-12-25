#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int before_[5005], after_[5005], left_, right_;
static long long dp_[5005], fresh_[5005], cost_;

static void move_to(int l, int r) {
    while (right_ < r) { right_++; if (before_[right_] >= left_) cost_ += right_ - before_[right_]; }
    while (left_ > l) { left_--; if (after_[left_] <= right_) cost_ += after_[left_] - left_; }
    while (right_ > r) { if (before_[right_] >= left_) cost_ -= right_ - before_[right_]; right_--; }
    while (left_ < l) { if (after_[left_] <= right_) cost_ -= after_[left_] - left_; left_++; }
}

static void solve(int lo, int hi, int first, int last) {
    if (lo > hi) return;
    int mid = (lo + hi) / 2, end = mid - 1, pick = first;
    move_to(first, end);
    long long best = 1LL << 62, now = cost_;
    for (int cut = first; cut <= (last < end ? last : end); cut++) {
        if (dp_[cut] + now < best) { best = dp_[cut] + now; pick = cut; }
        if (after_[cut] <= end) now -= after_[cut] - cut;
    }
    fresh_[mid] = best;
    solve(lo, mid - 1, first, pick);
    solve(mid + 1, hi, pick, last);
}

/* crop[0..n-1]. Return the smallest total belt length with exactly k bays. */
long long belt_length(int n, int k, const int* crop) {
    static int seen[5005];
    for (int i = 0; i <= n; i++) seen[i] = -1;
    for (int i = 0; i < n; i++) { before_[i] = -1000000000; after_[i] = 1000000000; }
    for (int i = 0; i < n; i++) {
        if (seen[crop[i]] >= 0) { before_[i] = seen[crop[i]]; after_[seen[crop[i]]] = i; }
        seen[crop[i]] = i;
    }
    left_ = 0; right_ = -1; cost_ = 0;
    for (int i = 0; i <= n; i++) dp_[i] = 1LL << 60;
    dp_[0] = 0;
    for (int layer = 1; layer <= k; layer++) {
        for (int i = 0; i <= n; i++) fresh_[i] = 1LL << 60;
        solve(layer, n, layer - 1, n - 1);
        for (int i = 0; i <= n; i++) dp_[i] = fresh_[i];
    }
    return dp_[n];
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* crop = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &crop[i]);
    printf("%lld\n", belt_length(n, k, crop));
    return 0;
}
