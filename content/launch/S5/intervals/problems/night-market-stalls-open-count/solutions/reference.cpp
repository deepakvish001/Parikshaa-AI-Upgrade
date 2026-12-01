#include <bits/stdc++.h>
using namespace std;

// A stall [l, r) is open at moment p exactly when l <= p < r.
// open(p) = #(l <= p) - #(r <= p): every stall that has closed by p also opened by p.
vector<int> stallsOpen(const vector<int>& ls, const vector<int>& rs, const vector<int>& moments) {
    vector<int> starts(ls), ends(rs);
    sort(starts.begin(), starts.end());
    sort(ends.begin(), ends.end());
    vector<int> res;
    res.reserve(moments.size());
    for (int p : moments) {
        int opened = upper_bound(starts.begin(), starts.end(), p) - starts.begin();
        int closed = upper_bound(ends.begin(), ends.end(), p) - ends.begin();
        res.push_back(opened - closed);  // viz: ask
    }
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> ls(n), rs(n), moments(q);
    for (int k = 0; k < n; k++) cin >> ls[k] >> rs[k];
    for (auto& p : moments) cin >> p;
    string out;
    for (int x : stallsOpen(ls, rs, moments)) {
        out += to_string(x);
        out += '\n';
    }
    cout << out;
    return 0;
}
