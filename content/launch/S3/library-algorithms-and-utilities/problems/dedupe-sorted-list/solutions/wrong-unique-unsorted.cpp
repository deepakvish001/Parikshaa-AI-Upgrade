#include <bits/stdc++.h>
using namespace std;

// Bug: calls unique before sorting. unique only removes copies that stand next to each other,
// so 42 17 42 keeps both 42s; the later sort puts them side by side and they are printed twice.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int &v : a) cin >> v;
    a.erase(unique(a.begin(), a.end()), a.end());
    sort(a.begin(), a.end());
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
