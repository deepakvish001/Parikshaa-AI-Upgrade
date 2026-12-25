#include <bits/stdc++.h>
using namespace std;

// tubes[i] is fitted on day i+1. Return the answer for every start day.
vector<int> firstDays(int n, long long P, const vector<pair<int, int>>& tubes) {
    int m = tubes.size();
    vector<int> parent(n + 1), sz(n + 1, 1), history, out(m, -1);
    for (int i = 0; i <= n; i++) parent[i] = i;
    long long pairs = 0;
    auto join = [&](int i) {
        int u = tubes[i - 1].first, v = tubes[i - 1].second;
        while (parent[u] != u) u = parent[u];
        while (parent[v] != v) v = parent[v];
        if (u == v) return;
        if (sz[u] < sz[v]) swap(u, v);
        pairs += (long long)sz[u] * sz[v];
        parent[v] = u;
        sz[u] += sz[v];
        history.push_back(v);
    };
    auto undo = [&](size_t mark) {
        while (history.size() > mark) {
            int child = history.back();
            history.pop_back();
            int root = parent[child];
            sz[root] -= sz[child];
            pairs -= (long long)sz[root] * sz[child];
            parent[child] = child;
        }
    };
    // the tubes strictly between day high and day first are already joined
    function<void(int, int, int, int)> solve = [&](int low, int high, int first, int last) {
        if (low > high) return;
        int mid = (low + high) / 2;
        size_t base = history.size();
        for (int i = mid; i <= min(high, first - 1); i++) join(i);
        size_t mark = history.size();
        int found = m + 1;
        for (int day = max(first, mid); day <= min(last, m); day++) {
            join(day);
            if (pairs >= P) {
                found = day;
                break;
            }
        }
        out[mid - 1] = found <= m ? found : -1;  // viz: start
        undo(mark);
        solve(low, mid - 1, first, found);
        undo(base);
        for (int i = max(first, high + 1); i < found; i++) join(i);
        solve(mid + 1, high, found, last);
        undo(base);
    };
    solve(1, m, 1, m + 1);
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long P;
    cin >> n >> m >> P;
    vector<pair<int, int>> tubes(m);
    for (auto& e : tubes) cin >> e.first >> e.second;
    for (int x : firstDays(n, P, tubes)) cout << x << ' ';
    cout << '\n';
    return 0;
}
