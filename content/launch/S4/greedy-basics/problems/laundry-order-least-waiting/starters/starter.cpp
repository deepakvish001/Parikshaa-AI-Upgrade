#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> t(n), w(n);
    for (int i = 0; i < n; i++) cin >> t[i] >> w[i];
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    long long total = 0;
    // TODO: choose the order with the least total waiting and add up the total
    string out = to_string(total) + "\n";
    for (int k = 0; k < n; k++) {
        out += to_string(order[k] + 1);
        out += (k + 1 < n ? ' ' : '\n');
    }
    cout << out;
    return 0;
}
