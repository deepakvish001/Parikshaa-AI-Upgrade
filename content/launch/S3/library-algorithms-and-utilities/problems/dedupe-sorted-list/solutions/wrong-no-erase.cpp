#include <bits/stdc++.h>
using namespace std;

// Bug: sorts and calls unique, but ignores the iterator it returns and never erases.
// The vector keeps its old size, so the count is n and the tail after the distinct values
// (leftover old values) is printed and searched too.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int &v : a) cin >> v;
    sort(a.begin(), a.end());
    unique(a.begin(), a.end());
    string out = to_string(a.size()) + '\n';
    for (size_t i = 0; i < a.size(); i++) {
        if (i) out += ' ';
        out += to_string(a[i]);
    }
    out += '\n';
    for (int j = 0; j < q; j++) {
        int x;
        cin >> x;
        auto it = lower_bound(a.begin(), a.end(), x);
        bool found = it != a.end() && *it == x;
        out += found ? to_string(it - a.begin() + 1) : string("ABSENT");
        out += '\n';
    }
    cout << out;
    return 0;
}
