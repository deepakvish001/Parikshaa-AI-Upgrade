#include <bits/stdc++.h>
using namespace std;

// Returns the tanker that serves each request, or 0.
vector<int> serveRequests(long long r, int T, const vector<long long>& cap, const vector<long long>& asks) {
    priority_queue<pair<long long, int>> heap;  // (water, -number)
    for (size_t j = 0; j < cap.size(); j++) heap.push({cap[j], -(int)(j + 1)});
    deque<pair<int, int>> away;
    vector<int> served;
    for (int i = 0; i < (int)asks.size(); i++) {
        while (!away.empty() && away.front().first <= i) {
            int j = away.front().second;
            away.pop_front();
            heap.push({cap[j - 1], -j});
        }
        if (heap.empty() || heap.top().first < asks[i]) {
            served.push_back(0);  // viz: refuse
            continue;
        }
        auto [water, minus] = heap.top();
        heap.pop();
        long long left = water - asks[i];
        served.push_back(-minus);  // viz: give
        if (left < r) away.push_back({i + T + 1, -minus});
        else heap.push({left, minus});
    }
    return served;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, n, T;
    long long r;
    cin >> m >> n >> r >> T;
    vector<long long> cap(m), asks(n);
    for (auto& c : cap) cin >> c;
    for (auto& x : asks) cin >> x;
    vector<int> served = serveRequests(r, T, cap, asks);
    for (int i = 0; i < n; i++) cout << served[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
