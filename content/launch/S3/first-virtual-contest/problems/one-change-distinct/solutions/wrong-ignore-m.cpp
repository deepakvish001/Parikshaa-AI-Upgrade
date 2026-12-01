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
        long long d = unique(a.begin(), a.end()) - a.begin();
        // BUG: "a repeat means 1 more design" - but only if a new design is left in 1..m.
        long long best = min(d + 1, (long long)n);
        out += to_string(best) + "\n";
    }
    cout << out;
    return 0;
}
