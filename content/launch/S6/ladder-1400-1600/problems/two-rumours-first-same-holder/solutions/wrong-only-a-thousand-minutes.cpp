#include <bits/stdc++.h>
using namespace std;

// nxt[i] is who member i forwards to, i = 1..n. Return one answer per {a, b}.
vector<int> meetMinutes(int n, const vector<int>& nxt, const vector<pair<int, int>>& queries) {
    vector<vector<int>> up(17, nxt);
    for (int k = 1; k < 17; k++)
        for (int i = 1; i <= n; i++) up[k][i] = up[k - 1][up[k - 1][i]];
    vector<int> answers;
    for (auto [a, b] : queries) {
        int t = 0;
        if (a != b) {
            int x = a, y = b, m = 0;
            while (x != y && m < 1000) x = nxt[x], y = nxt[y], m++;
            if (x != y) {
                answers.push_back(-1);
                continue;
            }
            for (int k = 16; k >= 0; k--)
                if (up[k][a] != up[k][b]) {
                    a = up[k][a], b = up[k][b], t += 1 << k;  // viz: jump
                }
            t = nxt[a] == nxt[b] ? t + 1 : -1;
        }
        answers.push_back(t);  // viz: done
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
    vector<pair<int, int>> queries(q);
    for (auto& [a, b] : queries) cin >> a >> b;
    for (int t : meetMinutes(n, nxt, queries)) cout << t << '\n';
    return 0;
}
