#include <bits/stdc++.h>
using namespace std;

int res_[110][110], level_[110], at_[110], nodes_;

void reach_(int s) {
    memset(level_, -1, sizeof level_);
    level_[s] = 0;
    vector<int> q{s};
    for (size_t h = 0; h < q.size(); h++)
        for (int v = 0; v < nodes_; v++)
            if (res_[q[h]][v] > 0 && level_[v] < 0) {
                level_[v] = level_[q[h]] + 1;
                q.push_back(v);
            }
}

int push_(int u, int t, int limit) {
    if (u == t) return limit;
    for (int& v = at_[u]; v < nodes_; v++) {
        if (res_[u][v] > 0 && level_[v] == level_[u] + 1) {
            int got = push_(v, t, std::min(limit, res_[u][v]));
            if (got) {
                res_[u][v] -= got;
                res_[v][u] += got;
                return got;
            }
        }
    }
    return 0;
}

void solve_(const vector<int>& dancers, const vector<int>& all, const vector<int>& minutes, const vector<string>& can, vector<pair<int, int>>& share) {
    if (dancers.empty()) return;
    vector<int> slots;
    int have = 0, count = dancers.size();
    for (int j : all)
        for (int i : dancers)
            if (can[i][j] == '1') {
                slots.push_back(j);
                have += minutes[j];
                break;
            }
    if (have == 0) return;
    nodes_ = count + slots.size() + 2;
    int s = 0, t = nodes_ - 1;
    memset(res_, 0, sizeof res_);
    for (int a = 0; a < count; a++) {
        res_[s][1 + a] = have;
        for (size_t b = 0; b < slots.size(); b++)
            if (can[dancers[a]][slots[b]] == '1') res_[1 + a][1 + count + b] = 1000000000;
    }
    for (size_t b = 0; b < slots.size(); b++) res_[1 + count + b][t] = minutes[slots[b]] * count;
    int flow = 0;
    while (true) {  // viz: split
        reach_(s);
        if (level_[t] < 0) break;
        memset(at_, 0, sizeof at_);
        while (int got = push_(s, t, 1000000000)) flow += got;
    }
    if (flow == have * count) {
        int g = std::__gcd(have, count);
        for (int i : dancers) share[i] = {have / g, count / g};
        return;
    }
    vector<int> poor, rest, taken, others;
    for (int a = 0; a < count; a++) (level_[1 + a] >= 0 ? poor : rest).push_back(dancers[a]);  // viz: cut
    for (int j : slots) {
        bool used = false;
        for (int i : poor) used = used || can[i][j] == '1';
        (used ? taken : others).push_back(j);
    }
    solve_(poor, taken, minutes, can, share);
    solve_(rest, others, minutes, can, share);
}
// Return k pairs {p, q}, the share of each dancer in lowest terms.
vector<pair<int, int>> fairShares(int k, int m, const vector<int>& minutes, const vector<string>& can) {
    vector<pair<int, int>> share(k, {0, 1});
    vector<int> dancers(k), slots(m);
    for (int i = 0; i < k; i++) dancers[i] = i;
    for (int j = 0; j < m; j++) slots[j] = j;
    solve_(dancers, slots, minutes, can, share);
    return share;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, m;
    cin >> k >> m;
    vector<int> minutes(m);
    for (int& v : minutes) cin >> v;
    vector<string> can(k);
    for (auto& row : can) cin >> row;
    for (auto [p, q] : fairShares(k, m, minutes, can)) cout << p << ' ' << q << '\n';
    return 0;
}
