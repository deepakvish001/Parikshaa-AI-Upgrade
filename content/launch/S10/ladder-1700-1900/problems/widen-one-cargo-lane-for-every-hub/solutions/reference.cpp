#include <bits/stdc++.h>
using namespace std;

vector<long long> bestArrivals(const vector<int>& a, const vector<array<int, 3>>& lanes) {
    int n = a.size();
    vector<vector<pair<int, int>>> near(n);
    for (auto [u, v, c] : lanes) {
        near[u - 1].push_back({v - 1, c});
        near[v - 1].push_back({u - 1, c});
    }
    vector<int> parent(n, -1), room(n, 0), order = {0};
    for (int k = 0; k < (int)order.size(); k++) {
        int v = order[k];
        for (auto [to, c] : near[v])
            if (to != parent[v]) {
                parent[to] = v;
                room[to] = c;
                order.push_back(to);
            }
    }
    auto through = [](long long waiting, long long deeper, long long cap) {
        if (waiting > cap) return waiting - cap;
        return min(deeper, cap - waiting);
    };
    vector<long long> total(a.begin(), a.end()), first(n, 0), second(n, 0);
    vector<int> who(n, -1);
    auto offer = [&](int v, int child, long long gain) {
        if (gain > first[v]) {
            second[v] = first[v];
            first[v] = gain;
            who[v] = child;
        } else if (gain > second[v]) {
            second[v] = gain;
        }
    };
    for (int k = n - 1; k > 0; k--) {
        int v = order[k], p = parent[v];
        total[p] += min(total[v], (long long)room[v]);
        offer(p, v, through(total[v], first[v], room[v]));  // viz: up
    }
    for (int k = 1; k < n; k++) {
        int v = order[k], p = parent[v];
        long long cap = room[v];
        long long behind = total[p] - min(total[v], cap);
        long long other = who[p] == v ? second[p] : first[p];
        total[v] += min(behind, cap);
        offer(v, p, through(behind, other, cap));  // viz: down
    }
    for (int v = 0; v < n; v++) total[v] += first[v];
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    vector<array<int, 3>> lanes(n - 1);
    for (auto& e : lanes) cin >> e[0] >> e[1] >> e[2];
    vector<long long> answer = bestArrivals(a, lanes);
    for (int v = 0; v < n; v++) cout << answer[v] << (v + 1 < n ? ' ' : '\n');
    return 0;
}
