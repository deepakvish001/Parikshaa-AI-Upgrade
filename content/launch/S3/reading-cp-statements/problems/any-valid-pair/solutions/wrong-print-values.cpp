#include <bits/stdc++.h>
using namespace std;

// Bug: finds the right pair, but prints the 2 VALUES instead of their indices. On
// sample 1 it prints 2 7 for the first test, where 2 7 as indices means 2 + 4 = 6, not 9.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        long long x;
        cin >> n >> x;
        vector<long long> a(n);
        for (auto& v : a) cin >> v;
        unordered_map<long long, int> seen;
        string ans = "-1";
        for (int j = 1; j <= n; j++) {
            long long v = a[j - 1], need = x - v;
            if (seen.count(need)) {
                ans = to_string(need) + " " + to_string(v);
                break;
            }
            seen.emplace(v, j);
        }
        out += ans + "\n";
    }
    cout << out;
    return 0;
}
