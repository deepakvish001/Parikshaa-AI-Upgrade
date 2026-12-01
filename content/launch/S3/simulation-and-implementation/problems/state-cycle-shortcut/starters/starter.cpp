#include <bits/stdc++.h>
using namespace std;

// The contest template: fast I/O, 1 call per test case, all answers joined in 1 string.
// k reaches 10^18: keep it in long long.
vector<int> solve(vector<int> trays, long long k) {
    // TODO: return the tray sizes after k nights, from biggest to smallest
    return {};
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
        vector<int> trays(n);
        for (auto& v : trays) cin >> v;
        vector<int> res = solve(trays, k);
        for (size_t i = 0; i < res.size(); i++) {
            if (i) out += ' ';
            out += to_string(res[i]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
