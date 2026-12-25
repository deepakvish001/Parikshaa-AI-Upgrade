#include <bits/stdc++.h>
using namespace std;

// statements holds {t, x}. Return {count, smallest}.
pair<long long, long long> openLockers(long long top, int k, const vector<pair<int, int>>& statements) {
    int lies = 0;
    vector<pair<long long, int>> events;
    for (auto [t, x] : statements) {
        if (t == 1) {
            lies++;
            events.push_back({x, -1});
        } else if (t == 2) {
            events.push_back({x + 1LL, 1});
        } else {
            events.push_back({x, 1});
            events.push_back({x + 1LL, -1});
        }
    }
    sort(events.begin(), events.end());
    events.push_back({top + 1, 0});
    long long total = 0, first = 0, start = 1;
    for (auto [position, change] : events) {
        long long end = position < top + 1 ? position : top + 1;
        if (end > start) {
            if (lies <= k) {  // viz: block
                total += end - start;
                if (first == 0) first = start;
            }
            start = end;
        }
        lies += change;
    }
    return {total, first};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long top;
    int n, k;
    cin >> top >> n >> k;
    vector<pair<int, int>> statements(n);
    for (auto& s : statements) cin >> s.first >> s.second;
    auto [total, first] = openLockers(top, k, statements);
    cout << total << ' ' << first << '\n';
    return 0;
}
