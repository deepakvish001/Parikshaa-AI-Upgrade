#include <bits/stdc++.h>
using namespace std;

// a, b: {start, end} windows in time order.
int finishMinute(const vector<pair<int, int>>& a, const vector<pair<int, int>>& b, int setup, int need) {
    int left = need;
    size_t i = 0, j = 0;
    while (i < a.size() && j < b.size()) {
        int low = std::max(a[i].first, b[j].first);
        int high = std::min(a[i].second, b[j].second);
        int useful = high - low - setup;  // viz: meet
        if (useful >= left) return low + setup + left;  // viz: done
        if (useful > 0) { left -= useful; setup = 0; }
        if (a[i].second < b[j].second) i++;
        else j++;
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, setup, need;
    cin >> n >> m >> setup >> need;
    vector<pair<int, int>> a(n), b(m);
    for (auto& w : a) cin >> w.first >> w.second;
    for (auto& w : b) cin >> w.first >> w.second;
    cout << finishMinute(a, b, setup, need) << '\n';
    return 0;
}
