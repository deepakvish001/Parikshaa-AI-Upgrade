#include <bits/stdc++.h>
using namespace std;

// Return the can numbers of the first set in dictionary order that totals t, or {}.
vector<int> pickCans(int n, int t, const vector<int>& v) {
    vector<bitset<20001>> can(n + 1);
    can[n][0] = 1;
    for (int i = n - 1; i >= 0; i--) can[i] = can[i + 1] | (can[i + 1] << v[i]);
    if (!can[0][t]) return {};
    vector<int> chosen;
    int left = t;
    for (int i = 0; i < n; i++) {
        if (v[i] <= left && can[i + 1][left - v[i]]) {  // viz: look
            chosen.push_back(i + 1);
            left -= v[i];  // viz: take
        }
    }
    return chosen;
}

int main() {
    int n, t;
    cin >> n >> t;
    vector<int> v(n);
    for (int& x : v) cin >> x;
    vector<int> chosen = pickCans(n, t, v);
    if (chosen.empty()) {
        cout << -1 << '\n';
    } else {
        cout << chosen.size() << '\n';
        for (size_t i = 0; i < chosen.size(); i++) cout << (i ? " " : "") << chosen[i];
        cout << '\n';
    }
    return 0;
}
