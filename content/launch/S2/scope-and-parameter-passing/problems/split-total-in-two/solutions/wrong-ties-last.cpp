#include <bits/stdc++.h>
using namespace std;

// Wrong: uses <= when comparing with the best so far, so on a tie a later k
// replaces the earlier one and the last best k is printed.
void bestSplit(const vector<long long>& a, int& bestK, long long& bestDiff) {
    int n = a.size();
    long long total = 0;
    for (long long x : a) total += x;
    long long left = 0;
    for (int k = 1; k < n; k++) {
        left += a[k - 1];
        long long gap = llabs(left - (total - left));
        if (k == 1 || gap <= bestDiff) {
            bestK = k;
            bestDiff = gap;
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
