#include <bits/stdc++.h>
using namespace std;

vector<int> sortAll(int top, const vector<vector<int>>& after, vector<int>& wait) {
    vector<int> queue;
    for (int v = 1; v <= top; v++)
        if (wait[v] == 0) queue.push_back(v);
    for (size_t head = 0; head < queue.size(); head++) {
        for (int w : after[queue[head]])
            if (--wait[w] == 0) queue.push_back(w);
    }
    return queue;
}

vector<int> orderPlayers(int n, int m, const vector<int>& squad, const vector<pair<int, int>>& rules) {
    vector<int> group(n + 1, 0);
    int groups = m;
    for (int i = 1; i <= n; i++) group[i] = squad[i - 1] == 0 ? ++groups : squad[i - 1];
    vector<vector<int>> inside(n + 1), across(groups + 1);
    vector<int> insideWait(n + 1, 0), acrossWait(groups + 1, 0);
    for (auto [a, b] : rules) {
        if (group[a] == group[b]) {
            inside[a].push_back(b);
            insideWait[b]++;
        } else {
            across[group[a]].push_back(group[b]);
            acrossWait[group[b]]++;
        }
    }
    vector<int> players = sortAll(n, inside, insideWait);
    vector<int> blocks = sortAll(groups, across, acrossWait);
    if ((int)players.size() < n || (int)blocks.size() < groups) return {};
    vector<vector<int>> members(groups + 1);
    for (int p : players) members[group[p]].push_back(p);
    vector<int> answer;
    for (int block : blocks) {
        for (int player : members[block]) {
            answer.push_back(player);  // viz: add
        }
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<int> squad(n);
    for (int& s : squad) cin >> s;
    vector<pair<int, int>> rules(k);
    for (auto& r : rules) cin >> r.first >> r.second;
    vector<int> order = orderPlayers(n, m, squad, rules);
    if (order.empty()) cout << -1;
    for (size_t i = 0; i < order.size(); i++) cout << (i ? " " : "") << order[i];
    cout << '\n';
    return 0;
}
