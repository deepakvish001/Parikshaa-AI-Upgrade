#include <bits/stdc++.h>
using namespace std;

// Pick or skip each of a[i..end-1]; sum is the total of the items picked so far.
// Sums can reach 2 * 10^10, so they are long long.
void collectSums(const vector<long long>& a, int i, int end, long long sum, vector<long long>& out) {
    // Base case: every item of this half is decided, so sum is the sum of one subset.
    if (i == end) {
        out.push_back(sum);  // viz: leaf
        return;
    }
    collectSums(a, i + 1, end, sum + a[i], out);  // pick a[i]
    collectSums(a, i + 1, end, sum, out);         // skip a[i]
}

long long countTarget(const vector<long long>& a, long long k) {
    int n = a.size();
    int mid = n / 2;
    // All 2^mid sums of the left half and all 2^(n - mid) sums of the right half.
    // The empty subset of each half is a leaf too (its sum is 0).
    vector<long long> left, right;
    left.reserve(1 << mid);
    right.reserve(1 << (n - mid));
    collectSums(a, 0, mid, 0, left);
    collectSums(a, mid, n, 0, right);
    sort(right.begin(), right.end());
    // Sorting the left sums too is not needed for correctness, but then the values need come in
    // order and the binary searches touch memory that is already in the cache: about 3 times faster.
    sort(left.begin(), left.end());
    // The answer can be 2^40: it needs long long.
    long long total = 0;
    for (long long s : left) {
        // A full subset = a left part + a right part. The right part must add need.
        long long need = k - s;
        // equal_range gives the whole block of right sums equal to need, not just one of them.
        auto range = equal_range(right.begin(), right.end(), need);
        long long found = range.second - range.first;
        total += found;  // viz: match
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    cout << countTarget(a, k) << '\n';
    return 0;
}
