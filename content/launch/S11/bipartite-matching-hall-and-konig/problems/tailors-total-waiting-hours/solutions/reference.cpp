#include <bits/stdc++.h>
using namespace std;

// can[i] lists the tailors (1..m) for costume i. Return {sum, last hour}.
pair<long long, int> totalWaiting(int n, int m, const vector<vector<int>>& can) {
    vector<vector<int>> held(m + 1);
    long long total = 0;
    for (int i = 0; i < n; i++) {
        vector<int> from(m + 1, -1), moved(m + 1, -1), seen(m + 1, 0), line;
        for (int u : can[i]) {
            seen[u] = 1;
            line.push_back(u);
        }
        int best = line[0];
        for (size_t h = 0; h < line.size(); h++) {
            int t = line[h];
            if (held[t].size() < held[best].size()) best = t;
            if (held[best].empty()) break;
            for (int x : held[t])
                for (int u : can[x])
                    if (!seen[u]) {
                        seen[u] = 1;
                        from[u] = t;
                        moved[u] = x;
                        line.push_back(u);
                    }
        }
        int u = best;
        while (from[u] >= 0) {
            int t = from[u], x = moved[u];
            held[t].erase(find(held[t].begin(), held[t].end(), x));
            held[u].push_back(x);
            u = t;
        }
        held[u].push_back(i);
        total += held[best].size();  // viz: add
    }
    int last = 0;
    for (auto& h : held) last = max(last, (int)h.size());
    return {total, last};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> can(n);
    for (auto& row : can) {
        int t;
        cin >> t;
        row.resize(t);
        for (int& u : row) cin >> u;
    }
    auto answer = totalWaiting(n, m, can);
    cout << answer.first << ' ' << answer.second << '\n';
    return 0;
}
