#include <bits/stdc++.h>
using namespace std;

// Bug: the comparator looks only at the balance. std::sort is not stable, so accounts with
// equal balances come out in whatever order the sort leaves them, not by account number.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> bal(n);
    for (int& b : bal) cin >> b;
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int i, int j) { return bal[i] < bal[j]; });
    string out;
    for (int i : order) out += to_string(i + 1) + ' ';
    out.back() = '\n';
    cout << out;
    return 0;
}
