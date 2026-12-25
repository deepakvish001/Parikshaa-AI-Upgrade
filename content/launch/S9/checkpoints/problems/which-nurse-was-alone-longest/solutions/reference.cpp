#include <bits/stdc++.h>
using namespace std;

// Shift i is [s[i], e[i]). Return {nurse number from 1, alone minutes}.
pair<int, long long> loneliest(int n, const vector<int>& s, const vector<int>& e) {
    vector<pair<int, int>> events;
    for (int i = 0; i < n; i++) {
        events.push_back({s[i], i + 1});
        events.push_back({e[i], -(i + 1)});
    }
    sort(events.begin(), events.end());
    vector<long long> alone(n + 1, 0);
    int on = 0, who = 0, before = 0;
    for (auto& ev : events) {
        int time = ev.first;
        if (on == 1) alone[who] += time - before;  // viz: gap
        on += ev.second > 0 ? 1 : -1;
        who ^= abs(ev.second);
        before = time;
    }
    int best = 1;
    for (int i = 2; i <= n; i++)
        if (alone[i] > alone[best]) best = i;
    return {best, alone[best]};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> s(n), e(n);
    for (int i = 0; i < n; i++) cin >> s[i] >> e[i];
    auto [nurse, minutes] = loneliest(n, s, e);
    cout << nurse << ' ' << minutes << '\n';
    return 0;
}
