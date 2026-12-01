#include <bits/stdc++.h>
using namespace std;

// Sorts a[lo..hi] (both ends included) and returns the pairs i < j inside it with a[i] > a[j].
long long countInversions(vector<int>& a, vector<int>& tmp, int lo, int hi) {
    // Base case: one coach has no pair.
    if (lo >= hi) return 0;
    int mid = lo + (hi - lo) / 2;
    // Leap of faith: the pairs inside each half are counted, and each half comes back sorted.
    long long inv = countInversions(a, tmp, lo, mid) + countInversions(a, tmp, mid + 1, hi);
    // Pairs across the halves are counted while we merge. The total can pass 2^31 - 1: long long.
    int i = lo, j = mid + 1, k = lo;
    while (i <= mid && j <= hi) {
        if (a[i] <= a[j]) {
            // Equal numbers are not out of order, so a tie goes left and counts nothing.
            tmp[k] = a[i];
            i++;
        } else {
            // a[j] is smaller than a[i] and than every left number after it: mid - i + 1 pairs.
            tmp[k] = a[j];
            inv += mid - i + 1;  // viz: cross
            j++;
        }
        k++;
    }
    while (i <= mid) tmp[k++] = a[i++];
    while (j <= hi) tmp[k++] = a[j++];
    copy(tmp.begin() + lo, tmp.begin() + hi + 1, a.begin() + lo);  // viz: merged
    return inv;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    vector<int> tmp(n);  // one buffer, made once and shared by every merge
    cout << countInversions(a, tmp, 0, n - 1) << "\n";
    return 0;
}
