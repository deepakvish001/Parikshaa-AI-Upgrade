#include <bits/stdc++.h>
using namespace std;

// WRONG: sort by price; if the 2 cheapest share a stall, swap the second for the third cheapest.
// It never checks the stall of the third item.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<pair<long long, int>> v(n);
        for (auto &p : v) cin >> p.first;
        for (auto &p : v) cin >> p.second;
        sort(v.begin(), v.end());
        long long ans;
        if (n < 2) ans = -1;
        else if (v[0].second != v[1].second) ans = v[0].first + v[1].first;
        else if (n >= 3) ans = v[0].first + v[2].first;
        else ans = -1;
        out += to_string(ans) + "\n";
    }
    cout << out;
    return 0;
}
