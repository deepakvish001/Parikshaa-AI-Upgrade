#include <bits/stdc++.h>
using namespace std;

// Correct, but slow: tries every pair of prefix sums, about n^2 / 2 pairs. With loss days the
// sum can go down and up again, so no pair can be skipped.
pair<int, int> shortestStreak(const vector<int>& a, long long k) {
    int n = a.size();
    vector<long long> pre(n + 1, 0);
    for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + a[i];
    int bestLen = -1, bestStart = -1;
    for (int r = 1; r <= n; r++)
        for (int l = 0; l < r; l++)
            if (pre[r] - pre[l] >= k && (bestLen == -1 || r - l < bestLen || (r - l == bestLen && l + 1 < bestStart))) {
                bestLen = r - l;
                bestStart = l + 1;
            }
    return {bestLen, bestStart};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        long long k;
        cin >> n >> k;
        vector<int> a(n);
        for (auto& x : a) cin >> x;
        pair<int, int> res = shortestStreak(a, k);
        if (res.first == -1) out += "-1\n";
        else out += to_string(res.first) + " " + to_string(res.second) + "\n";
    }
    cout << out;
    return 0;
}
