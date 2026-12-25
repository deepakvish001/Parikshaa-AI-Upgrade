#include <bits/stdc++.h>
using namespace std;

// route j: period[j], stops routes[j], driving times rides[j]. Return the minute or -1.
long long earliestArrival(int n, const vector<int>& period, const vector<vector<int>>& routes, const vector<vector<int>>& rides) {
    vector<vector<int>> spots(n + 1);
    vector<int> seatStop, seatLeg;
    vector<long long> seatOffset, seatPeriod;
    for (size_t j = 0; j < routes.size(); j++) {
        long long offset = 0;
        for (size_t i = 0; i < routes[j].size(); i++) {
            int leg = i < rides[j].size() ? rides[j][i] : 0;
            if (leg) spots[routes[j][i]].push_back(seatStop.size());
            seatStop.push_back(routes[j][i]);
            seatLeg.push_back(leg);
            seatOffset.push_back(offset);
            seatPeriod.push_back(period[j]);
            offset += leg;
        }
    }
    vector<long long> dist(n + 1 + seatStop.size(), -1);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> heap;
    auto reach = [&](int node, long long when) {
        if (dist[node] < 0 || when < dist[node]) {
            dist[node] = when;
            heap.push({when, node});
        }
    };
    reach(1, 0);
    while (!heap.empty()) {
        auto [now, node] = heap.top();
        heap.pop();
        if (now != dist[node]) continue;
        if (node == n) return now;
        long long seen = now;  // viz: pop
        (void)seen;
        if (node <= n) {
            for (int s : spots[node]) {
                long long p = seatPeriod[s], o = seatOffset[s];
                long long leaves = o + (max(0LL, now - o) + p - 1) / p * p;
                reach(n + 2 + s, leaves + seatLeg[s]);
            }
        } else {
            int s = node - n - 1;
            reach(seatStop[s], now);
            if (seatLeg[s]) reach(node + 1, now + seatLeg[s]);
        }
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, r;
    cin >> n >> r;
    vector<int> period(r);
    vector<vector<int>> routes(r), rides(r);
    for (int j = 0; j < r; j++) {
        int k;
        cin >> period[j] >> k;
        routes[j].resize(k);
        rides[j].resize(k - 1);
        for (int& x : routes[j]) cin >> x;
        for (int& x : rides[j]) cin >> x;
    }
    cout << earliestArrival(n, period, routes, rides) << '\n';
    return 0;
}
