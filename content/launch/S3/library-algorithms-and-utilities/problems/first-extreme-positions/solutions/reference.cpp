#include <bits/stdc++.h>
using namespace std;

// minmax_element(first, last) returns a pair: the FIRST smallest element and the LAST largest
// element of [first, last), exactly what each question asks. Days l..r are a.begin() + l - 1 up
// to a.begin() + r (the end iterator is 1 past day r). O(r - l + 1) per question.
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
        auto [lo, hi] = minmax_element(a.begin() + l - 1, a.begin() + r);
        int p = int(lo - a.begin()) + 1;                                       // viz: low
        int t = int(hi - a.begin()) + 1;                                       // viz: high
        out += to_string(p) + ' ' + to_string(t) + '\n';
    }
    cout << out;
    return 0;
}
