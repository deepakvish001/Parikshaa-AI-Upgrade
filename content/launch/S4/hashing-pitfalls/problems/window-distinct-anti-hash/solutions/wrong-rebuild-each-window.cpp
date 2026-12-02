#include <bits/stdc++.h>
using namespace std;

// Builds a fresh set for every window: correct, but n - w + 1 windows of w cards each,
// about 10^10 inserts for n = 2 * 10^5 and w = 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, w;
    cin >> n >> w;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    string out;
    for (int s = 0; s + w <= n; s++) {
        set<long long> seen(a.begin() + s, a.begin() + s + w);
        out += to_string(seen.size());
        out += '\n';
    }
    cout << out;
    return 0;
}
