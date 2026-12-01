#include <bits/stdc++.h>
using namespace std;

// Sorts by t / w with integer division. It truncates (5 / 2 and 4 / 2 both give 2, so 2 different
// ratios look equal), and a bag with w = 0 divides by zero and crashes.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> t(n), w(n);
    for (int i = 0; i < n; i++) cin >> t[i] >> w[i];
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) {
        long long ra = t[a] / w[a], rb = t[b] / w[b];
        if (ra != rb) return ra < rb;
        return a < b;
    });
    long long time = 0, total = 0;
    for (int j : order) {
        time += t[j];
        total += w[j] * time;
    }
    cout << total << "\n";
    for (int k = 0; k < n; k++) cout << order[k] + 1 << (k + 1 < n ? ' ' : '\n');
    return 0;
}
