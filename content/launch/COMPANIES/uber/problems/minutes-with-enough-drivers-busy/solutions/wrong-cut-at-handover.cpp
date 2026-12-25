#include <bits/stdc++.h>
using namespace std;

// Ride i is driver[i] during [start[i], end[i]). Return {total, longest}.
pair<long long, long long> busyMinutes(int n, int k, const vector<int>& driver, const vector<int>& start, const vector<int>& end) {
    vector<array<int, 3>> rides(n);
    for (int i = 0; i < n; i++) rides[i] = {driver[i], start[i], end[i]};
    sort(rides.begin(), rides.end());
    vector<pair<int, int>> events;
    int i = 0;
    while (i < n) {
        int d = rides[i][0], left = rides[i][1], right = rides[i][2];
        i++;
        while (i < n && rides[i][0] == d && rides[i][1] <= right) {
            right = std::max(right, rides[i][2]);
            i++;
        }
        events.push_back({left, 1});
        events.push_back({right, -1});
    }
    sort(events.begin(), events.end());
    long long total = 0, best = 0, run = 0;
    int live = 0, last = 0;
    for (auto [time, change] : events) {
        if (time >= last) {
            if (live >= k) {
                total += time - last;
                run += time - last;
                best = std::max(best, run);
            } else {
                run = 0;
            }
            last = time;
        }
        live += change;  // viz: step
    }
    return {total, best};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> driver(n), start(n), stop(n);
    for (int i = 0; i < n; i++) cin >> driver[i] >> start[i] >> stop[i];
    auto [total, longest] = busyMinutes(n, k, driver, start, stop);
    cout << total << ' ' << longest << '\n';
    return 0;
}
