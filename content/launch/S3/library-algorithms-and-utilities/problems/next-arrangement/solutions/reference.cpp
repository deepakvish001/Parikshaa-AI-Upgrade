#include <bits/stdc++.h>
using namespace std;

// next_permutation turns the row into the next arrangement in dictionary order and returns
// true. On the last arrangement it returns false and leaves the row sorted, which is exactly
// the smallest arrangement we must print before WRAPPED. Copies are handled correctly.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int &v : a) cin >> v;
    bool moved = next_permutation(a.begin(), a.end());                         // viz: turn
    string out;
    for (int k = 0; k < n; k++) {
        if (k) out += ' ';
        out += to_string(a[k]);                                                // viz: put
    }
    out += '\n';
    if (!moved) out += "WRAPPED\n";
    cout << out;
    return 0;
}
