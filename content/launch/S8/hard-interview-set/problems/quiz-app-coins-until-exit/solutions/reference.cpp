#include <bits/stdc++.h>
using namespace std;

long long mostCoins(int n, const vector<int>& coin, const vector<int>& finish, const vector<pair<int, int>>& links) {
    vector<vector<int>> g(n + 1);
    for (auto [u, v] : links) g[u].push_back(v);
    vector<char> stop(n + 1, 0);
    for (int s : finish) stop[s] = 1;
    vector<int> index(n + 1, 0), low(n + 1, 0), group(n + 1, 0), stk{1}, work{1}, at(n + 1, 0);
    vector<long long> best{0};
    int clock = 1;
    index[1] = low[1] = 1;
    while (!work.empty()) {
        int x = work.back();
        if (at[x] < (int)g[x].size()) {
            int y = g[x][at[x]++];
            if (!index[y]) {
                index[y] = low[y] = ++clock;
                stk.push_back(y);
                work.push_back(y);
            } else if (!group[y]) {
                low[x] = min(low[x], index[y]);
            }
            continue;
        }
        work.pop_back();
        if (!work.empty()) low[work.back()] = min(low[work.back()], low[x]);
        if (low[x] != index[x]) continue;
        int gid = best.size();
        vector<int> members;
        int y;
        do {
            y = stk.back();
            stk.pop_back();
            group[y] = gid;
            members.push_back(y);
        } while (y != x);
        long long after = -1, own = 0;
        bool ends = false;
        for (int a : members) {
            ends = ends || stop[a];
            own += coin[a - 1];
            for (int b : g[a])
                if (group[b] != gid) after = max(after, best[group[b]]);
        }
        if (ends) after = max(after, 0LL);
        best.push_back(after < 0 ? -1 : after + own);  // viz: group
    }
    return best[group[1]];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, f;
    cin >> n >> m >> f;
    vector<int> coin(n), finish(f);
    for (int& x : coin) cin >> x;
    for (int& x : finish) cin >> x;
    vector<pair<int, int>> links(m);
    for (auto& p : links) cin >> p.first >> p.second;
    cout << mostCoins(n, coin, finish, links) << '\n';
    return 0;
}
