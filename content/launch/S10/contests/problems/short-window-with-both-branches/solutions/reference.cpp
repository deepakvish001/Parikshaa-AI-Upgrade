#include <bits/stdc++.h>
using namespace std;

// Return the smallest length, or -1.
int shortestSpan(const vector<int>& mainTimes, const vector<int>& feature, int x, int y) {
    vector<pair<int, int>> events;
    for (int t : mainTimes) events.push_back({t, 0});
    for (int t : feature) events.push_back({t, 1});
    sort(events.begin(), events.end());
    int have[2] = {0, 0};
    int left = 0, best = -1;
    for (auto& e : events) {
        have[e.second]++;  // viz: add
        while (have[0] >= x && have[1] >= y) {
            int span = e.first - events[left].first;
            if (best < 0 || span < best) best = span;
            have[events[left].second]--;
            left++;
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, x, y;
    cin >> n >> m >> x >> y;
    vector<int> a(n), b(m);
    for (int& v : a) cin >> v;
    for (int& v : b) cin >> v;
    cout << shortestSpan(a, b, x, y) << '\n';
    return 0;
}
