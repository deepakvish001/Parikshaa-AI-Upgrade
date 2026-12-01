#include <bits/stdc++.h>
using namespace std;

// Split a around the value x: first every card < x, then every card == x, then every card > x.
// Inside each group the cards keep the order they had in a (a stable split), so we use three new arrays.
vector<int> stableThreeWay(const vector<int>& a, int x, array<int, 3>& cnt) {
    vector<int> less, equal, greater;
    for (int i = 0; i < (int)a.size(); i++) {
        int v = a[i];
        if (v < x) {
            less.push_back(v);  // viz: less
        } else if (v == x) {
            equal.push_back(v);  // viz: equal
        } else {
            greater.push_back(v);  // viz: greater
        }
    }
    // The three group sizes; the equal group can be empty when x is not in a.
    cnt = {(int)less.size(), (int)equal.size(), (int)greater.size()};
    vector<int> res = less;
    res.insert(res.end(), equal.begin(), equal.end());
    res.insert(res.end(), greater.begin(), greater.end());
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, x;
    cin >> n >> x;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    array<int, 3> cnt;
    vector<int> res = stableThreeWay(a, x, cnt);
    string out;
    for (int i = 0; i < n; i++) {
        if (i) out += ' ';
        out += to_string(res[i]);
    }
    out += '\n';
    out += to_string(cnt[0]) + " " + to_string(cnt[1]) + " " + to_string(cnt[2]) + "\n";
    cout << out;
    return 0;
}
