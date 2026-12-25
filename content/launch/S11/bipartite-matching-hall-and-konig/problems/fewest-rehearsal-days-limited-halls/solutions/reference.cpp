#include <bits/stdc++.h>
using namespace std;

struct Plan {
    vector<pair<int, int>> ends;
    vector<vector<int>> at;
    vector<int> color, cnt;
    vector<int> walk(int x, int c, int d) {
        vector<int> path;
        while (at[x][c] >= 0) {
            int i = at[x][c];
            path.push_back(i);
            x = ends[i].first + ends[i].second - x;
            swap(c, d);
        }
        return path;
    }
    void flip(const vector<int>& path, int c, int d) {
        for (int i : path) at[ends[i].first][color[i]] = at[ends[i].second][color[i]] = -1;
        for (int i : path) {
            cnt[color[i]]--;
            color[i] = c + d - color[i];
            cnt[color[i]]++;
            at[ends[i].first][color[i]] = at[ends[i].second][color[i]] = i;
        }
    }
};

// pairs holds {x, y}, numbered from 1. Return {days, day of each rehearsal}.
pair<int, vector<int>> planRehearsals(int a, int b, int k, const vector<pair<int, int>>& pairs) {
    int e = pairs.size();
    Plan p;
    vector<int> deg(a + b, 0);
    for (auto& q : pairs) {
        p.ends.push_back({q.first - 1, a + q.second - 1});
        deg[q.first - 1]++;
        deg[a + q.second - 1]++;
    }
    int days = max(*max_element(deg.begin(), deg.end()), (e + k - 1) / k);
    p.at.assign(a + b, vector<int>(days, -1));
    p.color.assign(e, -1);
    p.cnt.assign(days, 0);
    for (int i = 0; i < e; i++) {
        int u = p.ends[i].first, v = p.ends[i].second, pick = -1;
        for (int c = 0; c < days && pick < 0; c++)
            if (p.at[u][c] < 0 && p.at[v][c] < 0) pick = c;
        if (pick < 0) {
            pick = find(p.at[u].begin(), p.at[u].end(), -1) - p.at[u].begin();
            int other = find(p.at[v].begin(), p.at[v].end(), -1) - p.at[v].begin();
            p.flip(p.walk(v, pick, other), pick, other);
        }
        p.color[i] = pick;
        p.at[u][pick] = p.at[v][pick] = i;
        p.cnt[pick]++;  // viz: paint
    }
    while (true) {
        int big = max_element(p.cnt.begin(), p.cnt.end()) - p.cnt.begin();
        if (p.cnt[big] <= k) break;
        int small = min_element(p.cnt.begin(), p.cnt.end()) - p.cnt.begin();
        for (int s = 0; s < a + b; s++) {
            if (p.at[s][big] < 0 || p.at[s][small] >= 0) continue;
            vector<int> path = p.walk(s, big, small);
            if (path.size() % 2) {
                p.flip(path, big, small);
                break;
            }
        }
    }
    for (int& c : p.color) c++;
    return {days, p.color};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int a, b, e, k;
    cin >> a >> b >> e >> k;
    vector<pair<int, int>> pairs(e);
    for (auto& q : pairs) cin >> q.first >> q.second;
    auto answer = planRehearsals(a, b, k, pairs);
    cout << answer.first << '\n';
    for (int i = 0; i < e; i++) cout << answer.second[i] << (i + 1 < e ? ' ' : '\n');
    return 0;
}
