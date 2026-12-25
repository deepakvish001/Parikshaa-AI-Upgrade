#include <bits/stdc++.h>
using namespace std;

static bitset<300> levels_[60][300];

vector<int> afterArrows(int n, const vector<pair<int, int>>& arrows, const vector<pair<int, long long>>& questions) {
    for (auto& [u, v] : arrows) levels_[0][u - 1][v - 1] = 1;
    auto move = [&](int b, const bitset<300>& boards) {
        bitset<300> result;
        for (int i = boards._Find_first(); i < 300; i = boards._Find_next(i)) result |= levels_[b][i];
        return result;
    };
    for (int b = 1; b < 60; b++)
        for (int i = 0; i < n; i++) levels_[b][i] = move(b - 1, levels_[b - 1][i]);
    vector<int> answers;
    for (auto& [s, k] : questions) {
        bitset<300> boards;
        boards[s - 1] = 1;
        for (int b = 0; b < 60; b++)
            if (k >> b & 1) boards = move(b, boards);  // viz: jump
        answers.push_back(boards.count());
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<pair<int, int>> arrows(m);
    for (auto& [u, v] : arrows) cin >> u >> v;
    vector<pair<int, long long>> questions(q);
    for (auto& [s, k] : questions) cin >> s >> k;
    for (int x : afterArrows(n, arrows, questions)) cout << x << '\n';
    return 0;
}
