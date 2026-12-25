#include <bits/stdc++.h>
using namespace std;

int releaseDay(int n, const vector<long long>& cap, const vector<long long>& hours, const vector<pair<int, int>>& before) {
    vector<int> need(n, 0);
    for (auto& e : before) need[e.second - 1] |= 1 << (e.first - 1);
    vector<pair<int, long long>> best(1 << n, {1000000000, 0});
    best[0] = {0, 0};
    for (int mask = 0; mask < (1 << n); mask++) {
        int day = best[mask].first;
        long long used = best[mask].second;
        if (day == 1000000000) continue;
        for (int i = 0; i < n; i++) {
            if ((mask >> i & 1) || (need[i] & mask) != need[i]) continue;
            pair<int, long long> state(day, used + hours[i]);
            if (state.second > cap[day % 7]) {
                int later = day + 1;
                while (cap[later % 7] < hours[i]) later++;
                state = {later, hours[i]};
            }
            if (state < best[mask | (1 << i)]) best[mask | (1 << i)] = state;  // viz: add
        }
    }
    return best[(1 << n) - 1].first + 1;
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<long long> cap(7), hours(n);
    for (auto& x : cap) cin >> x;
    for (auto& x : hours) cin >> x;
    vector<pair<int, int>> before(m);
    for (auto& e : before) cin >> e.first >> e.second;
    cout << releaseDay(n, cap, hours, before) << '\n';
    return 0;
}
