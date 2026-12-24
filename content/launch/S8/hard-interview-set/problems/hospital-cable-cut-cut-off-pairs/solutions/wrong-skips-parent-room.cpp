#include <bits/stdc++.h>
using namespace std;

long long worstCut(int n, const string& kind, const vector<pair<int, int>>& cables) {
    vector<vector<pair<int, int>>> g(n + 1);
    for (int i = 0; i < (int)cables.size(); i++) {
        g[cables[i].first].push_back({cables[i].second, i});
        g[cables[i].second].push_back({cables[i].first, i});
    }
    vector<long long> w(n + 1, 0), l(n + 1, 0);
    long long wards = 0, labs = 0, best = 0;
    for (int i = 0; i < n; i++) {
        w[i + 1] = kind[i] == 'W';
        l[i + 1] = kind[i] == 'L';
        wards += w[i + 1];
        labs += l[i + 1];
    }
    vector<int> index(n + 1, 0), low(n + 1, 0), came(n + 1, -1), at(n + 1, 0), work{1};
    int clock = 1;
    index[1] = low[1] = 1;
    while (!work.empty()) {
        int x = work.back();
        if (at[x] < (int)g[x].size()) {
            auto [y, i] = g[x][at[x]++];
            if (work.size() > 1 && y == work[work.size() - 2]) continue;
            if (!index[y]) {
                index[y] = low[y] = ++clock;
                came[y] = i;
                work.push_back(y);
            } else {
                low[x] = min(low[x], index[y]);
            }
            continue;
        }
        work.pop_back();
        if (work.empty()) break;
        int p = work.back();
        low[p] = min(low[p], low[x]);
        if (low[x] > index[p]) best = max(best, w[x] * (labs - l[x]) + (wards - w[x]) * l[x]);
        w[p] += w[x];
        l[p] += l[x];  // viz: up
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    string kind;
    cin >> n >> m >> kind;
    vector<pair<int, int>> cables(m);
    for (auto& p : cables) cin >> p.first >> p.second;
    cout << worstCut(n, kind, cables) << '\n';
    return 0;
}
