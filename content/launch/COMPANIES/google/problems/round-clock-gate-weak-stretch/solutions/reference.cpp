#include <bits/stdc++.h>
using namespace std;

// shifts holds {s, e}. Return {first minute, length}.
pair<int, int> weakStretch(int m, int k, const vector<pair<int, int>>& shifts) {
    vector<pair<int, int>> events = {{m, 0}};
    for (auto [s, e] : shifts) {
        events.push_back({s, 1});
        if (s < e) {
            events.push_back({e, -1});
        } else {
            events.push_back({m, -1});
            events.push_back({0, 1});
            events.push_back({e, -1});
        }
    }
    sort(events.begin(), events.end());
    vector<pair<int, int>> weak;
    int guards = 0, prev = 0;
    for (auto [at, change] : events) {
        if (at > prev && guards < k) {  // viz: sweep
            if (!weak.empty() && weak.back().second == prev) weak.back().second = at;
            else weak.push_back({prev, at});
        }
        prev = at;
        guards += change;
    }
    if (weak.empty()) return {-1, 0};
    int count_ = weak.size();
    bool joined = count_ > 1 && weak[0].first == 0 && weak.back().second == m;
    int start = -1, length = 0;
    for (int i = joined ? 1 : 0; i < count_; i++) {
        int len = weak[i].second - weak[i].first;
        if (joined && i == count_ - 1) len += weak[0].second;
        if (len > length) {
            length = len;
            start = weak[i].first;
        }
    }
    return {start, length};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, k, n;
    cin >> m >> k >> n;
    vector<pair<int, int>> shifts(n);
    for (auto& p : shifts) cin >> p.first >> p.second;
    auto [start, length] = weakStretch(m, k, shifts);
    cout << start << ' ' << length << '\n';
    return 0;
}
