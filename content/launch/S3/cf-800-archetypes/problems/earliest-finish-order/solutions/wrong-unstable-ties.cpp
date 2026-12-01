#include <bits/stdc++.h>
using namespace std;

// Bug: sorts the indices by time only. std::sort is not stable, so tasks with equal times
// can come out in any order. The total is right, the printed order is not. For up to 16
// items std::sort happens to keep the input order, so both samples pass.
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
        sort(order.begin(), order.end(), [&](int x, int y) { return p[x] < p[y]; });
        long long fin = 0, total = 0;
        for (int i : order) {
            fin += p[i];
            total += fin;
        }
        out += to_string(total) + "\n";
        for (int k = 0; k < n; k++) {
            out += to_string(order[k] + 1);
            out += (k + 1 < n) ? ' ' : '\n';
        }
    }
    cout << out;
    return 0;
}
