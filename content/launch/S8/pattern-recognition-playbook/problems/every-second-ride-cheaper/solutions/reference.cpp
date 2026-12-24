#include <bits/stdc++.h>
using namespace std;

long long cheapestTrip(int n, int D, const vector<int>& a, const vector<int>& b, const vector<int>& f) {
    vector<vector<pair<int, int>>> near(n + 1);
    for (size_t i = 0; i < a.size(); i++) {
        near[a[i]].push_back({b[i], f[i]});
        near[b[i]].push_back({a[i], f[i]});
    }
    vector<long long> best(2 * n + 2, LLONG_MAX);
    best[2] = 0;
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
    heap.push({0, 2});
    while (!heap.empty()) {
        auto [cost, state] = heap.top();
        heap.pop();
        if (cost > best[state]) continue;
        int stop = state / 2, odd = state % 2;  // viz: pop
        if (stop == n) return cost;
        for (auto [to, fare] : near[stop]) {
            long long price = cost + (odd ? max(0, fare - D) : fare);
            int nxt = 2 * to + 1 - odd;
            if (price < best[nxt]) {
                best[nxt] = price;
                heap.push({price, nxt});
            }
        }
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, D;
    cin >> n >> m >> D;
    vector<int> a(m), b(m), f(m);
    for (int i = 0; i < m; i++) cin >> a[i] >> b[i] >> f[i];
    cout << cheapestTrip(n, D, a, b, f) << '\n';
    return 0;
}
