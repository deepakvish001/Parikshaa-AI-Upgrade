#include <bits/stdc++.h>
using namespace std;

// Pops only students strictly shorter than x, so an equal student stays on top
// and x is wrongly timed as if it stepped out right after the round of a taller student.
int roundsToSettle(const vector<int>& h) {
    vector<int> stH, stR;
    int best = 0;
    for (int x : h) {
        int r = 0;
        while (!stH.empty() && stH.back() < x) {
            r = max(r, stR.back());
            stH.pop_back();
            stR.pop_back();
        }
        r = stH.empty() ? 0 : r + 1;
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
    while (t--) {
        int n;
        cin >> n;
        vector<int> h(n);
        for (auto& v : h) cin >> v;
        cout << roundsToSettle(h) << '\n';
    }
    return 0;
}
