#include <bits/stdc++.h>
using namespace std;

// Bug (speed): std::count is correct, but it is a loop over all n amounts. 2 calls per query
// on 2 * 10^5 amounts and 8 * 10^4 queries are 3.2 * 10^10 comparisons.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int &v : a) cin >> v;
    string out;
    for (int j = 0; j < q; j++) {
        int x, y;
        cin >> x >> y;
        int cx = (int)count(a.begin(), a.end(), x), cy = (int)count(a.begin(), a.end(), y);
        out += to_string(cx + cy) + (cx > cy ? " YES\n" : " NO\n");
    }
    cout << out;
    return 0;
}
