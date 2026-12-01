#include <bits/stdc++.h>
using namespace std;

// Tries every squad l..r with a running minimum and sum: correct, but n(n + 1) / 2 squads,
// about 5 * 10^9 for n = 10^5.
long long bestStrength(const vector<int>& s) {
    int n = s.size();
    long long best = 0;
    for (int l = 0; l < n; l++) {
        long long low = s[l], total = 0;
        for (int r = l; r < n; r++) {
            low = min(low, (long long)s[r]);
            total += s[r];
            best = max(best, low * total);
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> s(n);
    for (auto& v : s) cin >> v;
    cout << bestStrength(s) << '\n';
    return 0;
}
