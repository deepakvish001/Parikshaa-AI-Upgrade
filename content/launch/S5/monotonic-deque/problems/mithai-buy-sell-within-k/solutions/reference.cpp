#include <bits/stdc++.h>
using namespace std;

// Buy on day i, sell on day j, with 1 <= j - i <= k. For each j, the cheapest buy day in
// j - k .. j - 1 is a sliding window minimum: a deque of indices whose prices rise front to back.
int bestTrade(const vector<int>& p, int k) {
    int n = p.size();
    vector<int> dq(n);  // int[] deque: dq[head .. tail - 1]
    int head = 0, tail = 0;
    int best = INT_MIN;
    for (int j = 1; j < n; j++) {
        int i = j - 1;  // day j - 1 becomes a possible buy day for j
        while (tail > head && p[dq[tail - 1]] >= p[i]) tail--;  // not cheaper and older: useless
        dq[tail++] = i;
        while (dq[head] < j - k) head++;  // too old: the khoya would spoil
        int buy = p[dq[head]];
        int profit = p[j] - buy;
        best = max(best, profit);  // viz: trade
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
