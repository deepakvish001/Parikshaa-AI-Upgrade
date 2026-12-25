#include <bits/stdc++.h>
using namespace std;

// rows holds n strings. Return {row, column, neighbours}.
array<int, 3> busiestRoom(const vector<string>& rows) {
    int n = rows.size(), m = rows[0].size();
    string cells;
    for (const string& row : rows) cells += row;
    vector<int> lab(n * m, -1), first, todo;
    const int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    for (int start = 0; start < n * m; start++) {
        if (lab[start] >= 0) continue;
        int room = first.size();
        first.push_back(start);
        lab[start] = room;
        todo.push_back(start);
        while (!todo.empty()) {
            int v = todo.back();
            todo.pop_back();
            for (int d = 0; d < 4; d++) {
                int a = v / m + dr[d], b = v % m + dc[d], u = a * m + b;
                if (a >= 0 && a < n && b >= 0 && b < m && lab[u] < 0 && cells[u] == cells[v]) {
                    lab[u] = room;
                    todo.push_back(u);
                }
            }
        }
    }
    vector<pair<int, int>> links;
    for (int v = 0; v < n * m; v++) {
        for (int u : {v % m + 1 < m ? v + 1 : -1, v + m < n * m ? v + m : -1}) {
            if (u >= 0 && lab[u] != lab[v]) {
                links.push_back({lab[v], lab[u]});
                links.push_back({lab[u], lab[v]});  // viz: link
            }
        }
    }
    sort(links.begin(), links.end());
    links.erase(unique(links.begin(), links.end()), links.end());
    vector<int> degree(first.size(), 0);
    for (auto& link : links) degree[link.first]++;
    int best = 0;
    for (int i = 1; i < (int)degree.size(); i++)
        if (degree[i] >= degree[best]) best = i;
    return {first[best] / m + 1, first[best] % m + 1, degree[best]};
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<string> rows(n);
    for (auto& row : rows) cin >> row;
    auto answer = busiestRoom(rows);
    cout << answer[0] << ' ' << answer[1] << ' ' << answer[2] << '\n';
    return 0;
}
