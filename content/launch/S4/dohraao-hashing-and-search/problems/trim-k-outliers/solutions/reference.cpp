#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int g;
    long long k;
    cin >> g >> k;
    vector<pair<long long, long long>> groups(g);   // (reading, how many times)
    for (auto& [x, c] : groups) cin >> x >> c;
    sort(groups.begin(), groups.end());
    vector<long long> v(g), pre(g + 1, 0);
    // pre[t] = how many readings the first t groups (in sorted order) hold
    for (int t = 0; t < g; t++) {
        v[t] = groups[t].first;
        pre[t + 1] = pre[t] + groups[t].second;
    }
    long long m = pre[g] - k;   // how many readings are kept
    long long best = LLONG_MAX;
    int j = 0;   // the window is the groups i..j
    for (int i = 0; i < g; i++) {
        if (j < i) j = i;
        while (j < g && pre[j + 1] - pre[i] < m) {
            j++;   // viz: grow
        }
        if (j == g) break;   // fewer than m readings from group i on
        long long spread = v[j] - v[i];
        best = min(best, spread);   // viz: window
    }
    cout << best << "\n";
    return 0;
}
