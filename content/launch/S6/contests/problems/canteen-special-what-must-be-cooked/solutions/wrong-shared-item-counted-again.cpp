#include <bits/stdc++.h>
using namespace std;

// times[i - 1] is for item i. needs holds {a, b}. Return {one cook, enough cooks}.
pair<long long, long long> cookTime(const vector<int>& times, const vector<pair<int, int>>& needs, const vector<int>& ready, int s) {
    int n = times.size();
    vector<vector<int>> near(n + 1);
    for (auto [a, b] : needs) near[a].push_back(b);
    vector<long long> finish(n + 1, -1);
    for (int v : ready) finish[v] = 0;
    long long total = 0;
    vector<pair<int, bool>> todo = {{s, false}};
    while (!todo.empty()) {
        auto [v, done] = todo.back();
        todo.pop_back();
        if (finish[v] >= 0) continue;
        if (done) {
            long long latest = 0;
            for (int u : near[v]) latest = max(latest, finish[u]);
            total += times[v - 1];
            finish[v] = latest + times[v - 1];  // viz: make
        } else {
            todo.push_back({v, true});
            for (int u : near[v])
                if (finish[u] < 0) todo.push_back({u, false});
        }
    }
    vector<long long> work(n + 1, -1);
    for (int v : ready) work[v] = 0;
    vector<pair<int, bool>> again = {{s, false}};
    while (!again.empty()) {
        auto [v, done] = again.back();
        again.pop_back();
        if (work[v] >= 0) continue;
        if (done) {
            long long sum = times[v - 1];
            for (int u : near[v]) sum += work[u];
            work[v] = sum;
        } else {
            again.push_back({v, true});
            for (int u : near[v])
                if (work[u] < 0) again.push_back({u, false});
        }
    }
    return {work[s], finish[s]};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k, s;
    cin >> n >> m >> k >> s;
    vector<int> times(n);
    for (int& t : times) cin >> t;
    vector<pair<int, int>> needs(m);
    for (auto& [a, b] : needs) cin >> a >> b;
    vector<int> ready(k);
    for (int& v : ready) cin >> v;
    auto [one, many] = cookTime(times, needs, ready, s);
    cout << one << ' ' << many << '\n';
    return 0;
}
