#include <bits/stdc++.h>
using namespace std;

// day i: d[i] students, s[i] a missing plate, w[i] a spare plate. Return {x, cost}.
pair<long long, long long> bestPlates(int n, long long r, const vector<long long>& d, const vector<long long>& s, const vector<long long>& w) {
    long long low = 0, high = *max_element(d.begin(), d.end());
    while (low < high) {
        long long mid = (low + high) / 2;
        long long change = r * (2 * mid + 1);
        for (int i = 0; i < n; i++) change += d[i] <= mid ? w[i] : -s[i];
        if (change >= 0)  // viz: probe
            high = mid;
        else
            low = mid + 1;
    }
    long long cost = r * low * low;
    for (int i = 0; i < n; i++) cost += d[i] > low ? s[i] * (d[i] - low) : w[i] * (low - d[i]);
    return {low, cost};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long r;
    cin >> n >> r;
    vector<long long> d(n), s(n), w(n);
    for (int i = 0; i < n; i++) cin >> d[i] >> s[i] >> w[i];
    auto [x, cost] = bestPlates(n, r, d, s, w);
    cout << x << ' ' << cost << '\n';
    return 0;
}
