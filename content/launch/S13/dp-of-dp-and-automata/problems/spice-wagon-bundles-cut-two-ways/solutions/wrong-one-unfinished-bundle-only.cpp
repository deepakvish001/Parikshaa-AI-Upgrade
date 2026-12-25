#include <bits/stdc++.h>
using namespace std;

const int MOD = 1000000007;

int twoWayRows(int n, const vector<string>& words) {
    vector<array<int, 3>> kids(1, {-1, -1, -1});
    vector<bool> ends(1, false);
    vector<int> deep(1, 0);
    for (const string& word : words) {
        int at = 0;
        for (char ch : word) {
            int c = ch - 'a';
            if (kids[at][c] < 0) {
                kids[at][c] = (int)kids.size();
                kids.push_back({-1, -1, -1});
                ends.push_back(false);
                deep.push_back(deep[at] + 1);
            }
            at = kids[at][c];
        }
        ends[at] = true;
    }
    int nodes = (int)kids.size();
    string start(nodes, 0);
    start[0] = 1;
    map<string, int> number;
    number[start] = 0;
    vector<string> states(1, start);
    vector<vector<int>> go;
    for (size_t s = 0; s < states.size(); s++) {
        string state = states[s];
        go.push_back({});  // viz: state
        for (int c = 0; c < 3; c++) {
            string fresh(nodes, 0);
            bool alive = false;
            for (int node = 0; node < nodes; node++) {
                int ways = state[node], to = kids[node][c];
                if (ways == 0 || to < 0) continue;
                if (ends[to]) fresh[0] = min(2, fresh[0] + ways);
                if (kids[to][0] >= 0 || kids[to][1] >= 0 || kids[to][2] >= 0) fresh[to] = ways;
                alive = alive || fresh[0] || fresh[to];
            }
            if (!alive) continue;
            int far = 0;
            for (int node = 1; node < nodes; node++) if (fresh[node]) far = max(far, deep[node]);
            for (int node = 1; node < nodes; node++) if (deep[node] < far) fresh[node] = 0;
            auto [it, isNew] = number.insert({fresh, (int)states.size()});
            if (isNew) states.push_back(fresh);
            go[s].push_back(it->second);
        }
    }
    int total = (int)states.size();
    vector<int> rows(total, 0);
    rows[0] = 1;
    for (int step = 0; step < n; step++) {
        vector<int> after(total, 0);
        for (int s = 0; s < total; s++)
            if (rows[s])
                for (int t : go[s]) after[t] = (after[t] + rows[s]) % MOD;
        rows = after;
    }
    int answer = 0;
    for (int s = 0; s < total; s++)
        if (states[s][0] == 2) answer = (answer + rows[s]) % MOD;
    return answer;
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<string> words(m);
    for (string& w : words) cin >> w;
    cout << twoWayRows(n, words) << '\n';
    return 0;
}
