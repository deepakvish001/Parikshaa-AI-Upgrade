#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long t;
    cin >> n >> t;
    vector<long long> a(n);
    for (auto &v : a) cin >> v;
    unordered_set<long long> seen, found;   // seen: numbers read so far; found: smaller number of each jodi
    seen.reserve(2 * n + 1);
    found.reserve(2 * n + 1);
    for (int i = 0; i < n; i++) {
        long long x = a[i];
        long long need = t - x;   // can reach 3 * 10^9 in size, so 64-bit
        if (seen.count(need)) {
            found.insert(x < need ? x : need);   // viz: hit
        }
        seen.insert(x);   // viz: look
    }
    cout << found.size() << '\n';
    return 0;
}
