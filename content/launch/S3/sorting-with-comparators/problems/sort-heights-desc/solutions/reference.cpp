#include <bits/stdc++.h>
using namespace std;

// The comparator answers one question: "must x come before y?" For tallest first that is x > y.
// It never subtracts, so nothing can overflow, and it is a strict order (x > x is false).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> h(n);
    for (int& x : h) cin >> x;
    sort(h.begin(), h.end(), [](int x, int y) { return x > y; });             // viz: sorted
    string out;
    for (int i = 0; i < n; i++) {
        if (i) out += ' ';
        out += to_string(h[i]);                                                // viz: put
    }
    out += '\n';
    cout << out;
    return 0;
}
