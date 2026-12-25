#include <bits/stdc++.h>
using namespace std;

// tubes[i] is taken out on day i+1 if i+1 <= d. Return d+1 counts.
vector<long long> tallySlips(int n, const vector<int>& subject, const vector<int>& amount,
                             const vector<pair<int, int>>& tubes, int d) {
    vector<int> parent(n + 1);
    vector<unordered_map<int, pair<long long, long long>>> bag(n + 1);
    for (int i = 1; i <= n; i++) {
        parent[i] = i;
        int a = amount[i - 1];
        bag[i][subject[i - 1]] = {max(a, 0), max(-a, 0)};
    }
    long long total = 0;
    auto root = [&](int a) {
        while (parent[a] != a) a = parent[a] = parent[parent[a]];
        return a;
    };
    auto join = [&](int u, int v) {
        u = root(u);
        v = root(v);
        if (u == v) return;
        if (bag[u].size() < bag[v].size()) swap(u, v);
        parent[v] = u;
        for (auto& [key, value] : bag[v]) {
            auto& have = bag[u][key];
            total += value.first * have.second + value.second * have.first;  // viz: merge
            have.first += value.first;
            have.second += value.second;
        }
        bag[v].clear();
    };
    for (size_t i = d; i < tubes.size(); i++) join(tubes[i].first, tubes[i].second);
    vector<long long> out(d + 1);
    for (int day = d; day > 0; day--) {
        out[day] = total;  // viz: day
        join(tubes[day - 1].first, tubes[day - 1].second);
    }
    out[0] = total;
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, d;
    cin >> n >> m >> d;
    vector<int> subject(n), amount(n);
    for (int& x : subject) cin >> x;
    for (int& x : amount) cin >> x;
    vector<pair<int, int>> tubes(m);
    for (auto& e : tubes) cin >> e.first >> e.second;
    for (long long x : tallySlips(n, subject, amount, tubes, d)) cout << x << ' ';
    cout << '\n';
    return 0;
}
