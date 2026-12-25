#include <bits/stdc++.h>
using namespace std;

// up[i] is the next station after i (0 = none). queries holds pairs {v, k}.
vector<int> kthStop(int n, const vector<int>& up, const vector<pair<int, int>>& queries) {
    int levels = 1;
    while ((1 << levels) <= n) levels++;
    vector<vector<int>> table(levels, up);
    for (int v = 1; v <= n; v++) {
        if (table[0][v] == 0) table[0][v] = v;
    }
    for (int j = 1; j < levels; j++) {
        for (int v = 0; v <= n; v++) table[j][v] = table[j - 1][table[j - 1][v]];
    }
    vector<int> answers;
    for (auto [v, k] : queries) {
        if (k >= n) {
            answers.push_back(-1);
            continue;
        }
        for (int j = 0; j < levels && (k >> j) > 0; j++) {
            if ((k >> j) & 1) v = table[j][v];  // viz: jump
        }
        answers.push_back(v ? v : -1);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> up(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> up[i];
    vector<pair<int, int>> queries(q);
    for (auto& [v, k] : queries) cin >> v >> k;
    for (int a : kthStop(n, up, queries)) cout << a << '\n';
    return 0;
}
