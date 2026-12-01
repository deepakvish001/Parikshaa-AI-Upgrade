#include <bits/stdc++.h>
using namespace std;

long long countInversions(vector<int>& a, vector<int>& tmp, int lo, int hi) {
    if (lo >= hi) return 0;
    int mid = lo + (hi - lo) / 2;
    long long inv = countInversions(a, tmp, lo, mid) + countInversions(a, tmp, mid + 1, hi);
    int i = lo, j = mid + 1, k = lo;
    while (i <= mid && j <= hi) {
        // Bug: takes the right number when a[i] >= a[j], so equal coach numbers are counted as out of order.
        if (a[i] < a[j]) tmp[k++] = a[i++];
        else { inv += mid - i + 1; tmp[k++] = a[j++]; }
    }
    while (i <= mid) tmp[k++] = a[i++];
    while (j <= hi) tmp[k++] = a[j++];
    copy(tmp.begin() + lo, tmp.begin() + hi + 1, a.begin() + lo);
    return inv;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    vector<int> tmp(n);
    cout << countInversions(a, tmp, 0, n - 1) << "\n";
    return 0;
}
