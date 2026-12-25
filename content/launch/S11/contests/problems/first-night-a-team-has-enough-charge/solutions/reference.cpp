#include <bits/stdc++.h>
using namespace std;

// events[i] = {kind, a, b}. Return the first event number for each team, or -1.
vector<int> readyTimes(int n, const vector<array<int, 3>>& events, const vector<long long>& need, const vector<vector<int>>& teams) {
    int m = events.size(), k = teams.size();
    vector<int> low(k, 1), high(k, m + 1);
    while (true) {
        vector<vector<int>> wanted(m + 1);
        bool openLeft = false;
        for (int j = 0; j < k; j++)
            if (low[j] < high[j]) {
                wanted[(low[j] + high[j]) / 2].push_back(j);
                openLeft = true;
            }
        if (!openLeft) break;
        vector<int> parent(n + 1), count(n + 1, 1);
        vector<long long> add(n + 1, 0);
        iota(parent.begin(), parent.end(), 0);
        for (int t = 1; t <= m; t++) {
            int kind = events[t - 1][0], a = events[t - 1][1], b = events[t - 1][2];
            while (parent[a] != a) a = parent[a];
            if (kind == 2) {
                add[a] += b;
            } else {
                while (parent[b] != b) b = parent[b];
                if (a != b) {
                    if (count[a] < count[b]) swap(a, b);
                    parent[b] = a;
                    add[b] -= add[a];
                    count[a] += count[b];
                }
            }
            for (int j : wanted[t]) {
                long long total = 0;
                for (int s : teams[j]) {
                    while (parent[s] != s) {
                        total += add[s];
                        s = parent[s];
                    }
                    total += add[s];
                }
                if (total >= need[j]) high[j] = t;  // viz: check
                else low[j] = t + 1;
            }
        }
    }
    for (int& t : low)
        if (t > m) t = -1;
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<array<int, 3>> events(m);
    for (auto& e : events) cin >> e[0] >> e[1] >> e[2];
    vector<long long> need(k);
    vector<vector<int>> teams(k);
    for (int j = 0; j < k; j++) {
        int c;
        cin >> need[j] >> c;
        teams[j].resize(c);
        for (int& s : teams[j]) cin >> s;
    }
    for (int t : readyTimes(n, events, need, teams)) cout << t << ' ';
    cout << '\n';
    return 0;
}
