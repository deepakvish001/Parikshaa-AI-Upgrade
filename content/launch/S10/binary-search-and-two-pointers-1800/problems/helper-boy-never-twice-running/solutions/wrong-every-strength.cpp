#include <bits/stdc++.h>
using namespace std;

static bool reaches(int n, int k, const vector<vector<pair<int, int>>>& near, int x) {
    vector<char> done(2 * n + 2, 0);
    vector<int> now = {2}, later;
    for (int used = 0; used <= k && !now.empty(); used++) {
        later.clear();
        while (!now.empty()) {
            int s = now.back();
            now.pop_back();
            if (done[s]) continue;
            done[s] = 1;  // viz: reach
            int gate = s / 2, helped = s % 2;
            if (gate == n) return true;
            for (auto [to, h] : near[gate]) {
                if (h <= x) now.push_back(2 * to);
                else if (!helped) later.push_back(2 * to + 1);
            }
        }
        now.swap(later);
    }
    return false;
}
// Each lane is {u, v, h}. Return the smallest strength or -1.
int leastStrength(int n, int k, const vector<array<int, 3>>& lanes) {
    vector<vector<pair<int, int>>> near(n + 1);
    vector<int> values = {0};
    for (auto& [u, v, h] : lanes) {
        near[u].push_back({v, h});
        near[v].push_back({u, h});
        values.push_back(h);
    }
    sort(values.begin(), values.end());
    int lo = 0, hi = values.size();
    while (lo < hi && !reaches(n, k, near, values[lo])) lo++;
    hi = lo;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (reaches(n, k, near, values[mid])) hi = mid;
        else lo = mid + 1;
    }
    return lo < (int)values.size() ? values[lo] : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<array<int, 3>> lanes(m);
    for (auto& [u, v, h] : lanes) cin >> u >> v >> h;
    cout << leastStrength(n, k, lanes) << '\n';
    return 0;
}
