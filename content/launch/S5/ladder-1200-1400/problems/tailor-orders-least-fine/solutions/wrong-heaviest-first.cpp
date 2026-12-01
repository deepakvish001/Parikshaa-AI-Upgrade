#include <bits/stdc++.h>
using namespace std;

// Bug: stitches the orders with the biggest fine per hour first, ignoring how long they take. A
// very long order with a slightly bigger fine then makes everybody else wait.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> t(n), w(n);
    for (auto& v : t) cin >> v;
    for (auto& v : w) cin >> v;
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int i, int j) { return w[i] > w[j]; });
    long long clock = 0, total = 0;
    for (int i : order) {
        clock += t[i];
        total += w[i] * clock;
    }
    cout << total << "\n";
    return 0;
}
