#include <bits/stdc++.h>
using namespace std;

// 1 pass with a hash map value -> first index. For a_j we look for x - a_j among the
// EARLIER values only, so i < j always and an index is never paired with itself.
// x reaches 2 * 10^9, more than an int holds: long long.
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
        for (auto& v : a) cin >> v;  // read the whole test before stopping early
        unordered_map<long long, int> seen;
        seen.reserve(2 * n);
        string ans = "-1";
        for (int j = 1; j <= n; j++) {
            long long v = a[j - 1];
            long long need = x - v;                                            // viz: look
            auto it = seen.find(need);
            if (it != seen.end()) {
                int i = it->second;
                ans = to_string(i) + " " + to_string(j);                       // viz: found
                break;
            }
            seen.emplace(v, j);  // keeps the first index of v
        }
        out += ans + "\n";                                                     // viz: answer
    }
    cout << out;
    return 0;
}
