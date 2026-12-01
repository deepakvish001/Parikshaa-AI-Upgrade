#include <bits/stdc++.h>
using namespace std;

// Returns the number of rounds in which at least one student steps out.
// The stack keeps students still waiting for a taller-or-equal student behind them;
// heights on it strictly fall from bottom to top. stR[j] is the round in which stH[j] steps out (0 = never).
int roundsToSettle(const vector<int>& h) {
    vector<int> stH, stR;
    int best = 0;
    for (int x : h) {
        int r = 0;
        while (!stH.empty() && stH.back() <= x) {
            r = max(r, stR.back());
            stH.pop_back();
            stR.pop_back();  // viz: pop
        }
        r = stH.empty() ? 0 : r + 1;  // viz: round
        stH.push_back(x);
        stR.push_back(r);
        best = max(best, r);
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
        int n;
        cin >> n;
        vector<int> h(n);
        for (auto& v : h) cin >> v;
        out += to_string(roundsToSettle(h));
        out += '\n';
    }
    cout << out;
    return 0;
}
