#include <bits/stdc++.h>
using namespace std;

// nxt[i] is the habit of student i (index 0 is unused). Return {second, student}, or {-1, -1} for never.
vector<pair<int, int>> firstMeeting(const vector<int>& nxt, const vector<pair<int, int>>& questions) {
    vector<vector<int>> up(17, nxt);
    for (int j = 1; j < 17; j++)
        for (size_t v = 0; v < nxt.size(); v++) up[j][v] = up[j - 1][up[j - 1][v]];
    vector<pair<int, int>> result;
    for (auto [a, b] : questions) {
        int x = a, y = b, second = 0;
        pair<int, int> meet = {-1, -1};
        if (a == b) {
            meet = {0, a};
        } else {
            for (int j = 15; j >= 0; j--) {
                if (up[j][x] != up[j][y]) {
                    x = up[j][x];
                    y = up[j][y];
                    second += 1 << j;
                }
            }
            if (nxt[x] == nxt[y]) meet = {second + 1, nxt[x]};
        }
        result.push_back(meet);  // viz: ask
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> nxt(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> nxt[i];
    vector<pair<int, int>> questions(q);
    for (auto& [a, b] : questions) cin >> a >> b;
    for (auto [second, student] : firstMeeting(nxt, questions)) {
        if (second < 0) cout << -1 << '\n';
        else cout << second << ' ' << student << '\n';
    }
    return 0;
}
