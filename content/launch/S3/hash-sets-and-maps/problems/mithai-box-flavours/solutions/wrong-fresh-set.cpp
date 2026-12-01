#include <bits/stdc++.h>
using namespace std;

// Bug: builds a fresh unordered_set for every window. Each answer is right, but that is
// (n - k + 1) * k inserts: about 1.6 * 10^9 when n = 8 * 10^4 and k = 4 * 10^4.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    string out;
    for (int s = 0; s + k <= n; s++) {
        unordered_set<int> seen;
        for (int j = s; j < s + k; j++) seen.insert(a[j]);
        out += to_string(seen.size());
        out += (s + k == n ? '\n' : ' ');
    }
    cout << out;
    return 0;
}
