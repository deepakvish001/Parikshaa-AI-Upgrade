#include <bits/stdc++.h>
using namespace std;

// visits holds {in, out}. Return {largest number inside, first such minute}.
pair<int, int> fullest(const vector<pair<int, int>>& visits) {
    vector<pair<int, int>> events;
    for (auto [start, end] : visits) {
        events.push_back({start, 1});
        events.push_back({end, -1});
    }
    sort(events.begin(), events.end());
    int inside = 0, best = 0, when = 0;
    for (auto [minute, change] : events) {
        inside += change;
        if (inside >= best) {  // viz: event
            best = inside;
            when = minute;
        }
    }
    return {best, when};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<int, int>> visits(n);
    for (auto& [a, b] : visits) cin >> a >> b;
    auto [best, when] = fullest(visits);
    cout << best << ' ' << when << '\n';
    return 0;
}
