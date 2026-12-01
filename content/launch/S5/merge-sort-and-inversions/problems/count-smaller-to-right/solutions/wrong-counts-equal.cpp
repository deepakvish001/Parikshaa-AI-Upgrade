#include <bits/stdc++.h>
using namespace std;

void countSmaller(const vector<int>& a, vector<int>& idx, vector<int>& tmp, vector<int>& cnt, int lo, int hi) {
    if (lo >= hi) return;
    int mid = lo + (hi - lo) / 2;
    countSmaller(a, idx, tmp, cnt, lo, mid);
    countSmaller(a, idx, tmp, cnt, mid + 1, hi);
    int i = lo, j = mid + 1, k = lo;
    while (i <= mid && j <= hi) {
        // Bug: takes the left student only when strictly smaller, so an equal right score goes out first
        // and is counted as "smaller" (it counts a[j] <= a[i], not a[j] < a[i]).
        if (a[idx[i]] < a[idx[j]]) { cnt[idx[i]] += j - (mid + 1); tmp[k++] = idx[i++]; }
        else tmp[k++] = idx[j++];
    }
    while (i <= mid) { cnt[idx[i]] += j - (mid + 1); tmp[k++] = idx[i++]; }
    while (j <= hi) tmp[k++] = idx[j++];
    copy(tmp.begin() + lo, tmp.begin() + hi + 1, idx.begin() + lo);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    vector<int> idx(n), tmp(n), cnt(n, 0);
    for (int k = 0; k < n; k++) idx[k] = k;
    countSmaller(a, idx, tmp, cnt, 0, n - 1);
    string out;
    for (int k = 0; k < n; k++) {
        if (k > 0) out += ' ';
        out += to_string(cnt[k]);
    }
    out += '\n';
    cout << out;
    return 0;
}
