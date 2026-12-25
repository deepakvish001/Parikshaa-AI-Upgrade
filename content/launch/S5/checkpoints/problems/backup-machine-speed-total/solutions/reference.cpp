#include <bits/stdc++.h>
using namespace std;

// Return the sum of backup speeds over all blocks.
long long backupTotal(const vector<int>& speed) {
    int n = speed.size();
    vector<int> left(n + 2), right(n + 2);
    for (int i = 0; i < n + 2; i++) left[i] = i - 1, right[i] = i + 1;
    vector<pair<int, int>> order;
    for (int i = 1; i <= n; i++) order.push_back({speed[i - 1], i});
    sort(order.begin(), order.end());
    long long total = 0;
    for (auto& [v, x] : order) {
        int a = left[x], b = right[x];
        long long blocks = 0;
        if (a >= 1) blocks += (long long)(a - left[a]) * (b - x);
        if (b <= n) blocks += (long long)(right[b] - b) * (x - a);
        total += blocks * v;  // viz: count
        right[a] = b;
        left[b] = a;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> speed(n);
    for (int& v : speed) cin >> v;
    cout << backupTotal(speed) << '\n';
    return 0;
}
