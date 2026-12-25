#include <bits/stdc++.h>
using namespace std;

// nxt[0] is not used; offices are 1..n.
vector<int> firstMeeting(const vector<int>& nxt, const vector<pair<int, int>>& queries) {
    vector<vector<int>> up(16, nxt);
    for (int j = 1; j < 16; j++)
        for (size_t x = 0; x < nxt.size(); x++) up[j][x] = up[j - 1][up[j - 1][x]];
    vector<int> answers;
    for (auto [s, t] : queries) {
        if (s == t) {
            answers.push_back(0);
            continue;
        }
        int day = 0;
        for (int j = 15; j >= 0; j--)
            if (up[j][s] != up[j][t]) {
                s = up[j][s];
                t = up[j][t];
                day += 1 << j;  // viz: jump
            }
        answers.push_back(nxt[s] == nxt[t] ? day + 1 : -1);  // viz: last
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
    for (auto& [s, t] : queries) cin >> s >> t;
    for (int day : firstMeeting(nxt, queries)) cout << day << '\n';
    return 0;
}
