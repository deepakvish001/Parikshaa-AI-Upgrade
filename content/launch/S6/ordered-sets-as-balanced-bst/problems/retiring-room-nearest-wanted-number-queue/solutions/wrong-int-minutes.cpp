#include <bits/stdc++.h>
using namespace std;

// guests holds {t, p, d} in arrival order. Return {minute, room} for each.
vector<pair<long long, int>> giveRooms(int m, const vector<array<int, 3>>& guests) {
    set<int> vacant;
    for (int room = 1; room <= m; room++) vacant.insert(room);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> busy;
    long long now = 0;
    vector<pair<long long, int>> answers;
    for (const auto& [t, p, d] : guests) {
        now = max(now, (long long)t);
        if (vacant.empty()) now = max(now, busy.top().first);
        while (!busy.empty() && busy.top().first <= now) {
            vacant.insert(busy.top().second);
            busy.pop();
        }
        auto it = vacant.lower_bound(p);  // viz: seek
        if (it == vacant.end() || (it != vacant.begin() && p - *prev(it) <= *it - p)) --it;
        int room = *it;
        vacant.erase(it);
        busy.push({(int32_t)(uint32_t)(now + d), room});  // minutes kept in 32 bits
        answers.push_back({now, room});
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, n;
    cin >> m >> n;
    vector<array<int, 3>> guests(n);
    for (auto& [t, p, d] : guests) cin >> t >> p >> d;
    for (const auto& [minute, room] : giveRooms(m, guests)) cout << minute << ' ' << room << '\n';
    return 0;
}
