#include <bits/stdc++.h>
using namespace std;

// Exchange argument: order i should come before order j when t[i] * w[j] < t[j] * w[i], that is,
// when t[i] / w[i] is smaller. Compare with cross products, never with divisions.
long long leastFine(const vector<long long>& t, const vector<long long>& w) {
    int n = t.size();
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int i, int j) { return t[i] * w[j] < t[j] * w[i]; });
    long long clock = 0, total = 0;
    for (int i : order) {
        clock += t[i];  // viz: clock
        total += w[i] * clock;  // viz: add
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> t(n), w(n);
    for (auto& v : t) cin >> v;
    for (auto& v : w) cin >> v;
    cout << leastFine(t, w) << "\n";
    return 0;
}
