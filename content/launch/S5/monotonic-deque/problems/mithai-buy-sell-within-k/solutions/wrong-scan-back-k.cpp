#include <bits/stdc++.h>
using namespace std;

// Correct, but slow: for every sell day it scans all k buy days before it, O(n * k).
int bestTrade(const vector<int>& p, int k) {
    int n = p.size();
    int best = INT_MIN;
    for (int j = 1; j < n; j++) {
        int buy = INT_MAX;
        for (int i = max(0, j - k); i < j; i++) buy = min(buy, p[i]);
        best = max(best, p[j] - buy);
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, k;
        cin >> n >> k;
        vector<int> p(n);
        for (auto& x : p) cin >> x;
        out += to_string(bestTrade(p, k));
        out += '\n';
    }
    cout << out;
    return 0;
}
