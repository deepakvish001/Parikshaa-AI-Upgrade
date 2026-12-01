#include <bits/stdc++.h>
using namespace std;

long long sortCount(vector<long long>& a, int lo, int hi) {
    if (lo >= hi) return 0;
    int mid = lo + (hi - lo) / 2;
    long long jumps = sortCount(a, lo, mid) + sortCount(a, mid + 1, hi);
    // Bug: no buffer. The merge writes straight into a[lo..hi], so taking a right number
    // overwrites a left number that has not been placed yet.
    int i = lo, j = mid + 1, k = lo;
    while (i <= mid && j <= hi) {
        if (a[i] <= a[j]) a[k++] = a[i++];
        else { a[k++] = a[j++]; jumps++; }
    }
    while (i <= mid) a[k++] = a[i++];
    while (j <= hi) a[k++] = a[j++];
    return jumps;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    long long jumps = sortCount(a, 0, n - 1);
    string out;
    for (int k = 0; k < n; k++) {
        if (k > 0) out += ' ';
        out += to_string(a[k]);
    }
    out += '\n';
    out += to_string(jumps);
    out += '\n';
    cout << out;
    return 0;
}
