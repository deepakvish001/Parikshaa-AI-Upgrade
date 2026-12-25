#include <bits/stdc++.h>
using namespace std;

static vector<array<int, 26>> automaton(const string& w) {
    int n = w.size();
    vector<int> pi(n, 0);
    vector<array<int, 26>> table(n);
    for (int i = 0; i < n; i++) {
        if (i) {
            int j = pi[i - 1];
            while (j && w[i] != w[j]) j = pi[j - 1];
            if (w[i] == w[j]) j++;
            pi[i] = j;
            table[i] = table[pi[i - 1]];
        } else {
            table[i].fill(0);
        }
        table[i][w[i] - 'a'] = i + 1;
    }
    return table;
}

// Return "Meena L", "Raju L" or "Draw".
string raceWinner(const string& a, const string& b, const string& x, const string& y) {
    auto da = automaton(a), db = automaton(b);
    int la = a.size(), lb = b.size();
    vector<int> ids((size_t)la * lb * 2, -1);
    vector<array<int, 3>> states = {{0, 0, 0}};
    ids[0] = 2;
    vector<vector<int>> before(3);
    vector<int> left(3, 0);
    for (size_t head = 0; head < states.size(); head++) {
        int i = states[head][0], j = states[head][1], t = states[head][2];
        int u = head + 2;
        for (char ch : (t ? y : x)) {
            int c = ch - 'a';
            int ni = da[i][c], nj = db[j][c], v;
            if (ni == la) v = 0;
            else if (nj == lb) v = 1;
            else {
                size_t key = ((size_t)ni * lb + nj) * 2 + (1 - t);
                if (ids[key] < 0) {
                    ids[key] = states.size() + 2;
                    states.push_back({ni, nj, 1 - t});
                    before.emplace_back();
                    left.push_back(0);
                }
                v = ids[key];
            }
            before[v].push_back(u);
            left[u]++;
        }
    }
    vector<int> who(before.size(), 0), dist(before.size(), 0), order = {0, 1};
    who[0] = 1;
    who[1] = 2;
    for (size_t h = 0; h < order.size(); h++) {
        int v = order[h];
        for (int u : before[v]) {
            if (who[u]) continue;
            int mover = states[u - 2][2] + 1;
            left[u]--;
            static map<int, int> soon;
            if (!soon.count(u)) soon[u] = dist[v] + 1;
            if (who[v] == mover || left[u] == 0) {
                who[u] = who[v];
                dist[u] = soon[u];
                order.push_back(u);
            }
        }
    }
    if (!who[2]) return "Draw";
    return string(who[2] == 1 ? "Meena " : "Raju ") + to_string(dist[2]);
}

int main() {
    string a, b, x, y;
    cin >> a >> b >> x >> y;
    cout << raceWinner(a, b, x, y) << '\n';
    return 0;
}
