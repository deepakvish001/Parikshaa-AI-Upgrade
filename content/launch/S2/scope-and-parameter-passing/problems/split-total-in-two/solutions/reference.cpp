#include <bits/stdc++.h>
using namespace std;

// Two answers through references: the best k and its difference.
// a is const &: no copy, no change.
void bestSplit(const vector<long long>& a, int& bestK, long long& bestDiff) {
    int n = a.size();
    long long total = 0;
    for (long long x : a) total += x;
    long long left = 0;
    bestK = 1;
    bestDiff = 0;
    for (int k = 1; k < n; k++) {
        left += a[k - 1];  // Raghav's shops are a[0..k-1]
        long long right = total - left;
        long long gap = llabs(left - right);  // viz: try
        if (k == 1 || gap < bestDiff) {  // strict <: on a tie the smaller k stays
            bestK = k;
            bestDiff = gap;  // viz: better
        }
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int bestK = 0;
    long long bestDiff = 0;
    bestSplit(a, bestK, bestDiff);
    cout << bestK << ' ' << bestDiff << '\n';
    return 0;
}
