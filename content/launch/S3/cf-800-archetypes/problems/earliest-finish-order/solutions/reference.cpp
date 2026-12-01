#include <bits/stdc++.h>
using namespace std;

// Shortest task first; equal times keep the input order. A finish time reaches 5 * 10^13
// and the total about 1.25 * 10^18: both long long.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<long long> p(n);
        for (auto& v : p) cin >> v;
        vector<int> order(n);
        iota(order.begin(), order.end(), 0);
        sort(order.begin(), order.end(), [&](int x, int y) {
            if (p[x] != p[y]) return p[x] < p[y];
            return x < y;
        });                                                                    // viz: sort
        long long fin = 0, total = 0;
        for (int i : order) {
            fin += p[i];
            total += fin;                                                      // viz: finish
        }
        out += to_string(total) + "\n";
        for (int k = 0; k < n; k++) {
            out += to_string(order[k] + 1);
            out += (k + 1 < n) ? ' ' : '\n';
        }                                                                      // viz: answer
    }
    cout << out;
    return 0;
}
