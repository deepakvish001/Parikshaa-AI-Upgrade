#include <bits/stdc++.h>
using namespace std;

// kinds[i] is 'L' or 'U' for motifs[i]. Return {"FIRST", t}, {"SECOND", t} or {"DRAW", 0}.
pair<string, int> borderGame(int k, const vector<char>& kinds, const vector<string>& motifs) {
    vector<array<int, 8>> nxt(1);
    nxt[0].fill(0);
    vector<int> bad(1, 0), good(1, 0);
    for (size_t i = 0; i < motifs.size(); i++) {
        int u = 0;
        for (char ch : motifs[i]) {
            int c = ch - 'a';
            if (!nxt[u][c]) {
                nxt[u][c] = nxt.size();
                nxt.push_back({});
                bad.push_back(0);
                good.push_back(0);
            }
            u = nxt[u][c];
        }
        if (kinds[i] == 'U') bad[u] = 1;
        else good[u] = 1;
    }
    int states = nxt.size();
    vector<int> fail(states, 0), order{0};
    for (size_t at = 0; at < order.size(); at++) {
        int u = order[at];
        for (int c = 0; c < k; c++) {
            int v = nxt[u][c];
            int back = u ? nxt[fail[u]][c] : 0;
            if (v) {
                fail[v] = back;
                bad[v] |= bad[back];
                good[v] |= good[back];
                order.push_back(v);
            } else {
                nxt[u][c] = back;
            }
        }
    }
    vector<int> result(states, 0), length(states, 0), left(states, 0), queue;
    vector<vector<int>> before(states);
    for (int u = 0; u < states; u++) {
        if (bad[u] || good[u]) continue;
        for (int c = 0; c < k; c++) {
            int v = nxt[u][c];
            if (bad[v]) continue;
            if (good[v]) result[u] = 1;
            else {
                left[u]++;
                before[v].push_back(u);
            }
        }
        if (result[u] == 1 || left[u] == 0) {
            if (result[u] == 0) result[u] = -1;
            length[u] = 1;
            queue.push_back(u);
        }
    }
    for (size_t head = 0; head < queue.size(); head++) {
        int v = queue[head];  // viz: settle
        for (int u : before[v]) {
            if (result[u]) continue;
            if (result[v] == 1) {
                left[u]--;
                if (left[u]) continue;
            }
            result[u] = -result[v];
            length[u] = length[v] + 1;
            queue.push_back(u);
        }
    }
    if (result[0] == 0) return {"DRAW", 0};
    return {result[0] == 1 ? "FIRST" : "SECOND", length[0]};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, m;
    cin >> k >> m;
    vector<char> kinds(m);
    vector<string> motifs(m);
    for (int i = 0; i < m; i++) cin >> kinds[i] >> motifs[i];
    auto [winner, t] = borderGame(k, kinds, motifs);
    cout << winner;
    if (winner != "DRAW") cout << ' ' << t;
    cout << '\n';
    return 0;
}
