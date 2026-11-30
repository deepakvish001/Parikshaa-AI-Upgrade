#include <bits/stdc++.h>
using namespace std;

// sort, then unique moves 1 copy of every value to the front and returns the new end;
// erase cuts off the rest. The vector is now the distinct values in increasing order, so
// a query is 1 lower_bound: the rank is the position + 1 if the value there is x.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int &v : a) cin >> v;
    sort(a.begin(), a.end());                                                  // viz: sort
    a.erase(unique(a.begin(), a.end()), a.end());                              // viz: keep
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
        out += found ? to_string(it - a.begin() + 1) : string("ABSENT");       // viz: ask
        out += '\n';
    }
    cout << out;
    return 0;
}
