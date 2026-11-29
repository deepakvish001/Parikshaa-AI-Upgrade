#include <bits/stdc++.h>
using namespace std;

// Write the best k (1 <= k < n) into bestK and its difference
// |sum(a[0..k-1]) - sum(a[k..n-1])| into bestDiff. On a tie, keep the smallest k.
void bestSplit(const vector<long long>& a, int& bestK, long long& bestDiff) {
    // TODO: your code here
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
