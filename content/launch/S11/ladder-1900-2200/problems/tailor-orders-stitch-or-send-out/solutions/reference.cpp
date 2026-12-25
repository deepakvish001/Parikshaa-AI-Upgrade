#include <bits/stdc++.h>
using namespace std;

long long minCost(int n, const vector<int>& t, const vector<int>& w, const vector<int>& f) {
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int x, int y) { return t[x] * w[y] < t[y] * w[x]; });
    int total = accumulate(t.begin(), t.end(), 0);
    vector<long long> best(total + 1, 1000000000000000000LL);
    best[0] = 0;
    int used = 0;
    for (int i : order) {
        used += t[i];
        for (int hour = used; hour >= 0; hour--) {
            long long value = best[hour] + f[i];
            if (hour >= t[i]) value = min(value, best[hour - t[i]] + (long long)w[i] * hour);
            best[hour] = value;  // viz: order
        }
    }
    return *min_element(best.begin(), best.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> t(n), w(n), f(n);
    for (int i = 0; i < n; i++) cin >> t[i] >> w[i] >> f[i];
    cout << minCost(n, t, w, f) << '\n';
    return 0;
}
