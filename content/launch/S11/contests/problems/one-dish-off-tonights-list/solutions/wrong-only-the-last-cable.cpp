#include <bits/stdc++.h>
using namespace std;

// parent[i], length[i] describe the cable above dish i (i = 2..n). Return {total, dish}.
pair<long long, int> bestDrop(int n, const vector<int>& parent, const vector<long long>& length, const vector<int>& listed) {
    vector<long long> count_(n + 1, 0), owner(n + 1, 0), saved(n + 1, 0);
    for (int d : listed) {
        count_[d] += 1;
        owner[d] += d;
    }
    long long total = 0;
    for (int v = n; v > 1; v--) {
        if (count_[v] == 0) continue;
        total += length[v];  // viz: cable
        if (count_[v] == 1 && owner[v] == v) saved[v] += length[v];
        count_[parent[v]] += count_[v];
        owner[parent[v]] += owner[v];
    }
    int dish = listed[0];
    for (int d : listed)
        if (saved[d] > saved[dish] || (saved[d] == saved[dish] && d < dish)) dish = d;
    return {total - saved[dish], dish};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> parent(n + 1, 0), listed(k);
    vector<long long> length(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int i = 2; i <= n; i++) cin >> length[i];
    for (int& d : listed) cin >> d;
    auto [total, dish] = bestDrop(n, parent, length, listed);
    cout << total << ' ' << dish << '\n';
    return 0;
}
