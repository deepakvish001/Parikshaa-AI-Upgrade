#include <bits/stdc++.h>
using namespace std;

// The right cross-product comparison, but no rule for equal ratios. std::sort is not stable, so bags
// with equal ratios come out in some other order. The total is still the least, but the printed order
// is not the first one in dictionary order.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> t(n), w(n);
    for (int i = 0; i < n; i++) cin >> t[i] >> w[i];
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) { return t[a] * w[b] < t[b] * w[a]; });
    long long time = 0, total = 0;
    for (int j : order) {
        time += t[j];
        total += w[j] * time;
    }
    string out = to_string(total) + "\n";
    for (int k = 0; k < n; k++) {
        out += to_string(order[k] + 1);
        out += (k + 1 < n ? ' ' : '\n');
    }
    cout << out;
    return 0;
}
