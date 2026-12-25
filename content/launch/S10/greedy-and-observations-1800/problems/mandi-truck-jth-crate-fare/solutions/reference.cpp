#include <bits/stdc++.h>
using namespace std;

pair<long long, long long> fareRange(int k, int j, vector<long long> w) {
    sort(w.begin(), w.end());
    int n = w.size();
    int t = n / k;
    long long low = 0, high = 0;
    for (int i = 1; i <= t; i++) {
        low += w[i * j - 1];  // viz: low
        high += w[n - i * (k - j + 1)];  // viz: high
    }
    return {low, high};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, j;
    cin >> n >> k >> j;
    vector<long long> w(n);
    for (auto& x : w) cin >> x;
    auto [low, high] = fareRange(k, j, w);
    cout << low << ' ' << high << '\n';
    return 0;
}
