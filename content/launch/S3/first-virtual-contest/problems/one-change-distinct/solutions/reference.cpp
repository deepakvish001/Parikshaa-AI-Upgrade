#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        long long m;
        cin >> n >> m;
        vector<long long> a(n);
        for (auto& x : a) cin >> x;
        sort(a.begin(), a.end());
        long long d = unique(a.begin(), a.end()) - a.begin();                 // viz: distinct
        // 1 change adds a new design only if some design repeats (d < n)
        // and some design from 1 to m is missing from the tray (d < m).
        long long best = min({d + 1, (long long)n, m});
        out += to_string(best) + "\n";                                         // viz: answer
    }
    cout << out;
    return 0;
}
