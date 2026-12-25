#include <bits/stdc++.h>
using namespace std;

struct Road { int to, len, cap; };

vector<long long> farAll(const vector<vector<Road>>& roads, int x) {
    vector<long long> dist(roads.size(), LLONG_MAX);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> todo;
    dist[1] = 0;
    todo.push({0, 1});
    while (!todo.empty()) {
        auto [d, at] = todo.top();
        todo.pop();
        if (d > dist[at]) continue;
        for (const Road& r : roads[at])
            if (r.cap >= x && d + r.len < dist[r.to]) {
                dist[r.to] = d + r.len;
                todo.push({dist[r.to], r.to});
            }
    }
    return dist;
}

int largestLoad(int n, int k, long long T, const vector<int>& shops, const vector<array<int, 4>>& lanes) {
    vector<vector<Road>> roads(n + 1);
    vector<int> values;
    for (const auto& l : lanes) {
        roads[l[0]].push_back({l[1], l[2], l[3]});
        roads[l[1]].push_back({l[0], l[2], l[3]});
        values.push_back(l[3]);
    }
    sort(values.begin(), values.end());
    vector<long long> back = farAll(roads, 1);
    int low = 0, high = values.size();
    while (low < high) {
        int mid = low + (high - low) / 2;
        vector<long long> out = farAll(roads, values[mid]);
        vector<long long> costs;
        for (int p : shops)
            if (out[p] != LLONG_MAX) costs.push_back(out[p] + back[p]);
        long long walk = 0;
        if ((int)costs.size() >= k) {
            nth_element(costs.begin(), costs.begin() + k - 1, costs.end());
            for (int i = 0; i < k; i++) walk += costs[i];
        }
        if ((int)costs.size() >= k && walk <= T) low = mid + 1;  // viz: test
        else high = mid;
    }
    return low ? values[low - 1] : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, s, k;
    long long T;
    cin >> n >> m >> s >> k >> T;
    vector<int> shops(s);
    for (int& x : shops) cin >> x;
    vector<array<int, 4>> lanes(m);
    for (auto& l : lanes) cin >> l[0] >> l[1] >> l[2] >> l[3];
    cout << largestLoad(n, k, T, shops, lanes) << '\n';
    return 0;
}
