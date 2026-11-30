#include <bits/stdc++.h>
using namespace std;

// Bug: copies and sorts the prices again for every question. Each answer is right, but that is
// q sorts of n numbers: about 5 * 10^4 * 8 * 10^5 steps on the largest tests.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> prices(n);
    for (int& p : prices) cin >> p;
    string out;
    for (int i = 0; i < q; i++) {
        int k;
        cin >> k;
        vector<int> copy = prices;
        sort(copy.begin(), copy.end());
        out += to_string(copy[k - 1]) + '\n';
    }
    cout << out;
    return 0;
}
