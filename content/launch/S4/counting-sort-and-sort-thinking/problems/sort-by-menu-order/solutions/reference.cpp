#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> a(n), b(m);
    for (auto& x : a) cin >> x;
    for (auto& x : b) cin >> x;
    // (code, menu place) pairs, sorted by code, so a binary search finds the place of a code.
    vector<pair<long long, int>> menu(m);
    for (int i = 0; i < m; i++) menu[i] = {b[i], i};
    sort(menu.begin(), menu.end());
    // A menu dish gets its place 0..m-1; any other dish gets m + code (larger, ordered by code).
    vector<long long> keys(n);
    for (int i = 0; i < n; i++) {
        long long x = a[i];
        auto it = lower_bound(menu.begin(), menu.end(), make_pair(x, INT_MIN));
        long long k = (it != menu.end() && it->first == x) ? it->second : m + x;
        keys[i] = k;  // viz: key
    }
    sort(keys.begin(), keys.end());  // viz: sorted
    string out;
    for (int i = 0; i < n; i++) {
        long long k = keys[i];
        if (i) out += ' ';
        out += to_string(k < m ? b[k] : k - m);
    }
    cout << out << "\n";
    return 0;
}
