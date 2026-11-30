#include <bits/stdc++.h>
using namespace std;

// Bug: uses min_element and max_element. max_element returns the FIRST largest element, but
// the question asks for the LAST day with the highest profit.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int &v : a) cin >> v;
    string out;
    for (int j = 0; j < q; j++) {
        int l, r;
        cin >> l >> r;
        auto lo = min_element(a.begin() + l - 1, a.begin() + r);
        auto hi = max_element(a.begin() + l - 1, a.begin() + r);
        out += to_string(lo - a.begin() + 1) + ' ' + to_string(hi - a.begin() + 1) + '\n';
    }
    cout << out;
    return 0;
}
