#include <bits/stdc++.h>
using namespace std;

// bell[i] is '0' or '1' for spot i + 1; paths are (u, v). Return a string of W, L, D.
string judgeSpots(int n, const string& bell, const vector<pair<int, int>>& paths) {
    vector<vector<int>> back(n);
    vector<int> left(n, 0), order;
    for (auto [u, v] : paths) {
        back[v - 1].push_back(u - 1);
        left[u - 1]++;
    }
    string res(n, 'D');
    for (int u = 0; u < n; u++)
        if (left[u] == 0) { res[u] = 'L'; order.push_back(u); }
    for (size_t i = 0; i < order.size(); i++) {
        int v = order[i];
        bool good = (res[v] == 'W') == (bell[v] == '1');
        for (int u : back[v]) {
            left[u]--;  // viz: path
            if (res[u] == 'D' && (good || left[u] == 0)) {
                res[u] = good ? 'W' : 'L';
                order.push_back(u);
            }
        }
    }
    return res;
}

static vector<vector<int>> go;
static string marks, memo, bells;

static char solve(int u) {
    if (memo[u]) return memo[u];
    if (marks[u]) return 'D';
    marks[u] = 1;
    bool draw = false;
    char answer = 'L';
    for (int v : go[u]) {
        char r = solve(v);
        if (r == 'D') draw = true;
        else if ((r == 'W') == (bells[v] == '1')) { answer = 'W'; break; }
    }
    if (answer == 'L' && draw) answer = 'D';
    marks[u] = 0;
    return memo[u] = answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    string bell;
    cin >> n >> m >> bell;
    vector<pair<int, int>> paths(m);
    for (auto& [u, v] : paths) cin >> u >> v;
    go.assign(n, {});
    for (auto [u, v] : paths) go[u - 1].push_back(v - 1);
    bells = bell;
    marks.assign(n, 0);
    memo.assign(n, 0);
    string out(n, 'D');
    for (int u = 0; u < n; u++) out[u] = solve(u);
    cout << out << '\n';
    return 0;
}
