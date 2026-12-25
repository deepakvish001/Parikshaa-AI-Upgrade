#include <bits/stdc++.h>
using namespace std;

string canWalk(int n, vector<pair<int, int>> arrows, const vector<pair<int, int>>& questions) {
    sort(arrows.begin(), arrows.end());
    int q = questions.size();
    string answer(q, '0');
    vector<bitset<2048>> bits(n + 1);
    for (int start = 0; start < q; start += 2048) {
        int size = min(2048, q - start);
        for (auto& row : bits) row.reset();
        for (int j = 0; j < size; j++) bits[questions[start + j].first][j] = 1;
        for (auto& [u, v] : arrows) bits[v] |= bits[u];  // viz: arrow
        for (int j = 0; j < size; j++)
            if (bits[questions[start + j].second][j]) answer[start + j] = '1';
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<pair<int, int>> arrows(m), questions(q);
    for (auto& [u, v] : arrows) cin >> u >> v;
    for (auto& [a, b] : questions) cin >> a >> b;
    cout << canWalk(n, arrows, questions) << '\n';
    return 0;
}
