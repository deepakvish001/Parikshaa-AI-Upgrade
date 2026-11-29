#include <bits/stdc++.h>
using namespace std;

// set<int> keeps the different prices sorted. C++ has no floor(), so build it from
// upper_bound(b): the first price > b. The price just before it is the largest price <= b,
// and if upper_bound is begin(), no price fits.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    set<int> shelf(a.begin(), a.end());
    size_t kinds = shelf.size();                                               // viz: build
    string out;
    for (int j = 0; j < q; j++) {
        int b;
        cin >> b;
        auto it = shelf.upper_bound(b);
        if (it == shelf.begin()) {
            out += "NONE\n";                                                   // viz: none
        } else {
            out += to_string(*prev(it)) + '\n';                                // viz: found
        }
    }
    cout << out;
    return 0;
}
