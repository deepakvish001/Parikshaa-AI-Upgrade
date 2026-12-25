#include <bits/stdc++.h>
using namespace std;

long long leastDiscomfort(long long B, const vector<long long>& a, const vector<long long>& d) {
    int n = a.size();
    long long low = 1, high = 1;
    for (int i = 0; i < n; i++) high = std::max(high, a[i] * (2 * d[i] - 1) + 1);
    while (low < high) {
        long long g = (low + high) / 2;
        long long used = 0;
        for (int i = 0; i < n; i++) {
            long long keep = (g + a[i] - 1) / a[i] / 2;
            if (keep < d[i]) used += d[i] - keep;
        }
        if (used <= B) {  // viz: try
            high = g;
        } else {
            low = g + 1;
        }
    }
    long long used = 0, total = 0;
    for (int i = 0; i < n; i++) {
        long long keep = std::min(d[i], (low + a[i] - 1) / a[i] / 2);
        used += d[i] - keep;
        total += a[i] * keep * keep;
    }
    return total - (B - used) * (low - 1);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long B;
    cin >> n >> B;
    vector<long long> a(n), d(n);
    for (auto& v : a) cin >> v;
    for (auto& v : d) cin >> v;
    cout << leastDiscomfort(B, a, d) << '\n';
    return 0;
}
