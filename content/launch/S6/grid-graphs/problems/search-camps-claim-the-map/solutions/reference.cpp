#include <bits/stdc++.h>
using namespace std;

// camps[i] = {row, column, start}, rows and columns from 1. Return the count of each camp.
vector<int> claimedSquares(const vector<string>& rows, const vector<array<int, 3>>& camps) {
    int n = rows.size(), m = rows[0].size(), k = camps.size();
    string cells;
    for (const string& row : rows) cells += row;
    vector<pair<int, int>> order;
    for (int i = 0; i < k; i++) order.push_back({camps[i][2], i});
    sort(order.begin(), order.end());
    vector<int> owner(n * m, 0), when(n * m, -1), frontier, fresh;
    const int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    int clock_ = 0, nxt = 0;
    auto reach = [&](int u, int who) {
        if (when[u] < 0) {
            when[u] = clock_;
            owner[u] = who;  // viz: claim
            fresh.push_back(u);
        } else if (when[u] == clock_ && who < owner[u]) {
            owner[u] = who;
        }
    };
    while (!frontier.empty() || nxt < k) {
        if (frontier.empty()) clock_ = order[nxt].first > clock_ ? order[nxt].first : clock_;
        else clock_++;
        fresh.clear();
        for (int v : frontier) {
            for (int d = 0; d < 4; d++) {
                int a = v / m + dr[d], b = v % m + dc[d];
                if (a >= 0 && a < n && b >= 0 && b < m && cells[a * m + b] == '.') reach(a * m + b, owner[v]);
            }
        }
        while (nxt < k && order[nxt].first == clock_) {
            int i = order[nxt++].second;
            reach((camps[i][0] - 1) * m + camps[i][1] - 1, i + 1);  // viz: camp
        }
        frontier.swap(fresh);
    }
    vector<int> result(k, 0);
    for (int who : owner)
        if (who) result[who - 1]++;
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<string> rows(n);
    for (auto& row : rows) cin >> row;
    vector<array<int, 3>> camps(k);
    for (auto& camp : camps) cin >> camp[0] >> camp[1] >> camp[2];
    vector<int> result = claimedSquares(rows, camps);
    for (int i = 0; i < k; i++) cout << result[i] << (i + 1 < k ? ' ' : '\n');
    return 0;
}
