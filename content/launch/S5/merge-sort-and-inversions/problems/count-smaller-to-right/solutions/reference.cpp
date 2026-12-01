#include <bits/stdc++.h>
using namespace std;

// Sorts idx[lo..hi] by score (a[idx[k]]), and adds to cnt[s] the smaller scores to the right of
// student s that are inside this part. The values never move; only the indexes do.
void countSmaller(const vector<int>& a, vector<int>& idx, vector<int>& tmp, vector<int>& cnt, int lo, int hi) {
    // Base case: one student has nobody to the right inside this part.
    if (lo >= hi) return;
    int mid = lo + (hi - lo) / 2;
    // Leap of faith: both halves get their own counts and come back sorted by score.
    countSmaller(a, idx, tmp, cnt, lo, mid);
    countSmaller(a, idx, tmp, cnt, mid + 1, hi);
    int i = lo, j = mid + 1, k = lo;
    while (i <= mid && j <= hi) {
        if (a[idx[i]] <= a[idx[j]]) {
            // Left student goes out. The right students already out (j - (mid + 1) of them) all have a
            // strictly smaller score (a tie would have gone left), and all of them stand to the right.
            cnt[idx[i]] += j - (mid + 1);  // viz: place
            tmp[k] = idx[i];
            i++;
        } else {
            tmp[k] = idx[j];
            j++;
        }
        k++;
    }
    while (i <= mid) {
        // Right half is used up: every right student is smaller, j - (mid + 1) = hi - mid of them.
        cnt[idx[i]] += j - (mid + 1);  // viz: place
        tmp[k++] = idx[i++];
    }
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
    for (int k = 0; k < n; k++) idx[k] = k;  // idx[k] = which student stands at place k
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
