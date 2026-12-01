#include <bits/stdc++.h>
using namespace std;

// Wrong: counts every line whose name lies between x and y, the "range count" of a sorted list,
// upper_bound(y) - lower_bound(x). It never checks that x and y are in the book, so a missing
// name still gets the lines around it instead of 0.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<string> a(n);
    for (auto &s : a) cin >> s;
    string out;
    while (q--) {
        string x, y;
        cin >> x >> y;
        long long ans = upper_bound(a.begin(), a.end(), y) - lower_bound(a.begin(), a.end(), x);
        out += to_string(ans);
        out += '\n';
    }
    cout << out;
    return 0;
}
