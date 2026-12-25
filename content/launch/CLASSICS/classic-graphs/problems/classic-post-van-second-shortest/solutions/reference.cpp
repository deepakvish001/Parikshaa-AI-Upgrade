#include <bits/stdc++.h>
using namespace std;

using ll = long long;

// roads holds {u, v, w} for every two-way road. Return the second best length, or -1.
long long secondRoute(int n, const vector<array<int, 3>>& roads) {
    vector<vector<pair<int, int>>> graph(n + 1);
    for (auto& r : roads) {
        graph[r[0]].push_back({r[1], r[2]});
        graph[r[1]].push_back({r[0], r[2]});
    }
    const ll far = numeric_limits<ll>::max() / 2;
    vector<ll> first(n + 1, far), second(n + 1, far);
    priority_queue<pair<ll, int>, vector<pair<ll, int>>, greater<pair<ll, int>>> heap;
    first[1] = 0;
    heap.push({0, 1});
    while (!heap.empty()) {
        auto [length, office] = heap.top();
        heap.pop();
        if (length > second[office]) continue;
        for (auto [nxt, w] : graph[office]) {
            ll total = length + w;
            if (total < first[nxt]) {
                second[nxt] = first[nxt];
                first[nxt] = total;  // viz: best
                heap.push({total, nxt});
            } else if (first[nxt] < total && total < second[nxt]) {
                second[nxt] = total;  // viz: next
                heap.push({total, nxt});
            }
        }
    }
    return second[n] < far ? second[n] : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> roads(m);
    for (auto& r : roads) cin >> r[0] >> r[1] >> r[2];
    cout << secondRoute(n, roads) << '\n';
    return 0;
}
