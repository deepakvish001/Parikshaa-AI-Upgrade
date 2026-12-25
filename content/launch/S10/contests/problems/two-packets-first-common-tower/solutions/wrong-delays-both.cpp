#include <bits/stdc++.h>
using namespace std;

// nxt[u] is where tower u passes the ping (nxt[0] is unused). Each query is {a, b, d}.
vector<int> meetTimes(int n, const vector<int>& nxt, const vector<array<int, 3>>& queries) {
    vector<vector<int>> up(30, vector<int>(n + 1, 0));
    up[0] = nxt;
    for (int j = 1; j < 30; j++)
        for (int v = 0; v <= n; v++) up[j][v] = up[j - 1][up[j - 1][v]];
    vector<int> answers;
    for (const auto& ask : queries) {
        int u = ask[0], v = ask[1], d = ask[2];
        for (int j = 0; j < 30; j++)
            if (d >> j & 1) { u = up[j][u]; v = up[j][v]; }
        int when;
        if (u == v) {
            when = d;
        } else if (up[16][u] != up[16][v]) {
            when = -1;
        } else {
            int x = u, y = v, extra = 0;
            for (int j = 15; j >= 0; j--)
                if (up[j][x] != up[j][y]) {
                    x = up[j][x];
                    y = up[j][y];
                    extra += 1 << j;
                }
            when = d + extra + 1;
        }
        answers.push_back(when);  // viz: ask
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> nxt(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> nxt[i];
    vector<array<int, 3>> queries(q);
    for (auto& ask : queries) cin >> ask[0] >> ask[1] >> ask[2];
    for (int when : meetTimes(n, nxt, queries)) cout << when << '\n';
    return 0;
}
