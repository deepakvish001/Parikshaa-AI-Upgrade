#include <bits/stdc++.h>
using namespace std;

// Sorts a[lo..hi] (both ends included) and returns the pairs i < j inside it with a[i] > 2 * a[j].
long long countPairs(vector<long long>& a, vector<long long>& tmp, int lo, int hi) {
    // Base case: one number has no pair.
    if (lo >= hi) return 0;
    int mid = lo + (hi - lo) / 2;
    // Leap of faith: pairs inside each half are counted, and each half comes back sorted.
    long long cnt = countPairs(a, tmp, lo, mid) + countPairs(a, tmp, mid + 1, hi);
    // Pass 1, before the merge: pairs across the halves. 2 * a[j] grows with j, so the first left
    // number above it only moves right. The values are long long, so 2 * a[j] (up to 4 * 10^9) is exact.
    int i = lo;
    for (int j = mid + 1; j <= hi; j++) {
        while (i <= mid && a[i] <= 2 * a[j]) i++;
        cnt += mid - i + 1;  // viz: count
    }
    // Pass 2: the ordinary merge, only to sort a[lo..hi] for the caller.
    i = lo;
    int j = mid + 1, k = lo;
    while (i <= mid && j <= hi) {
        if (a[i] <= a[j]) tmp[k++] = a[i++];
        else tmp[k++] = a[j++];
    }
    while (i <= mid) tmp[k++] = a[i++];
    while (j <= hi) tmp[k++] = a[j++];
    copy(tmp.begin() + lo, tmp.begin() + hi + 1, a.begin() + lo);  // viz: merged
    return cnt;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    vector<long long> tmp(n);
    cout << countPairs(a, tmp, 0, n - 1) << "\n";
    return 0;
}
