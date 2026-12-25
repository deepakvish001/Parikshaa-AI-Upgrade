#include <bits/stdc++.h>
using namespace std;

// Return one string per opening: "WIN t", "LOSE t" or "DRAW". The empty opening is "-".
vector<string> bellDuel(int k, const vector<string>& banned, const vector<string>& openings) {
    vector<array<int, 4>> go(1), child(1);
    child[0].fill(-1);
    go[0].fill(0);
    vector<char> endsHere(1, 0);
    for (const string& p : banned) {
        int s = 0;
        for (char c : p) {
            int x = c - 'a';
            if (child[s][x] < 0) {
                child[s][x] = child.size();
                array<int, 4> none;
                none.fill(-1);
                child.push_back(none);
                go.push_back({0, 0, 0, 0});
                endsHere.push_back(0);
            }
            s = child[s][x];
        }
        endsHere[s] = 1;
    }
    int m = child.size();
    vector<int> fail(m, 0), order(1, 0);
    for (size_t i = 0; i < order.size(); i++) {
        int s = order[i];
        endsHere[s] |= endsHere[fail[s]];
        for (int x = 0; x < k; x++) {
            int t = child[s][x], back = s ? go[fail[s]][x] : 0;
            if (t < 0) go[s][x] = back;
            else {
                go[s][x] = t;
                fail[t] = back;
                order.push_back(t);
            }
        }
    }
    vector<vector<int>> before(m);
    for (int s = 0; s < m; s++)
        if (!endsHere[s])
            for (int x = 0; x < k; x++) before[go[s][x]].push_back(s);
    vector<int> result(m, 0), strikes(m, 0), left(m, k), line;
    for (int s = 0; s < m; s++)
        if (endsHere[s]) result[s] = 1, line.push_back(s);
    for (size_t i = 0; i < line.size(); i++) {
        int t = line[i];
        for (int s : before[t]) {
            if (result[s]) continue;
            if (result[t] < 0) {
                result[s] = 1;  // viz: settle
            } else {
                if (--left[s]) continue;
                result[s] = -1;  // viz: lose
            }
            strikes[s] = strikes[t] + 1;
            if (result[s] < 0) {
                for (int x = 0; x < k; x++) strikes[s] = min(strikes[s], strikes[go[s][x]] + 1);
            }
            line.push_back(s);
        }
    }
    vector<string> answers;
    for (const string& o : openings) {
        int s = 0;
        if (o != "-")
            for (char c : o) s = go[s][c - 'a'];
        if (result[s] == 0) answers.push_back("DRAW");
        else answers.push_back((result[s] > 0 ? "WIN " : "LOSE ") + to_string(strikes[s]));
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, n, q;
    cin >> k >> n >> q;
    vector<string> banned(n), openings(q);
    for (auto& s : banned) cin >> s;
    for (auto& s : openings) cin >> s;
    for (const string& line : bellDuel(k, banned, openings)) cout << line << '\n';
    return 0;
}
