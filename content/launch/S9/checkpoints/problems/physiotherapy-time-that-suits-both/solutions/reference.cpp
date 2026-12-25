#include <bits/stdc++.h>
using namespace std;

// Each period is {l, r}. Return {blocks, earliest start}.
pair<int, int> sharedSlots(int k, vector<pair<int, int>> a, vector<pair<int, int>> b) {
    sort(a.begin(), a.end());
    sort(b.begin(), b.end());
    size_t i = 0, j = 0;
    int blocks = 0, earliest = -1;
    while (i < a.size() && j < b.size()) {
        int start = max(a[i].first, b[j].first);
        int end = min(a[i].second, b[j].second);
        if (end - start >= k) {
            blocks++;
            if (earliest < 0) earliest = start;
        }
        if (a[i].second < b[j].second) {
            i++;  // viz: first
        } else {
            j++;  // viz: second
        }
    }
    return {blocks, earliest};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<pair<int, int>> a(n), b(m);
    for (auto& p : a) cin >> p.first >> p.second;
    for (auto& p : b) cin >> p.first >> p.second;
    auto r = sharedSlots(k, a, b);
    cout << r.first << ' ' << r.second << '\n';
    return 0;
}
