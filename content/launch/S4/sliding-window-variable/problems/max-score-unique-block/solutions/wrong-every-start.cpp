#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for every start it builds a fresh set and extends the block until a value
// repeats. When the values rarely repeat the blocks are long: about 8 * 10^9 set steps for 1.3 * 10^5
// different values.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> p(n);
    for (auto &x : p) cin >> x;
    long long best = 0;
    for (int i = 0; i < n; i++) {
        unordered_set<long long> seen;
        long long s = 0;
        for (int j = i; j < n; j++) {
            if (!seen.insert(p[j]).second) break;
            s += p[j];
            best = max(best, s);
        }
    }
    cout << best << '\n';
    return 0;
}
