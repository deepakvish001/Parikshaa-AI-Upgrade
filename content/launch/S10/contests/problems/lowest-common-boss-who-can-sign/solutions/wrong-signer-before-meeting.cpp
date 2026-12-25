#include <bits/stdc++.h>
using namespace std;

// boss[i] is the boss of agent i (boss[1] = 0); limit[i] is agent i's limit. Return one answer per request {a, b, x}.
vector<int> lowestSigners(int n, const vector<int>& boss, const vector<int>& limit, const vector<array<int, 3>>& requests) {
    const int LOG = 16;
    vector<vector<int>> up(LOG, vector<int>(n + 1, 0)), best(LOG, vector<int>(n + 1, 0));
    up[0] = boss;
    best[0] = limit;
    best[0][0] = INT_MAX;
    for (int j = 1; j < LOG; j++) {
        for (int v = 0; v <= n; v++) {
            up[j][v] = up[j - 1][up[j - 1][v]];
            best[j][v] = std::max(best[j - 1][v], best[j - 1][up[j - 1][v]]);
        }
    }
    vector<int> depth(n + 1, 0), answers;
    for (int v = 2; v <= n; v++) depth[v] = depth[boss[v]] + 1;
    for (const auto& r : requests) {
        int a = r[0], b = r[1], x = r[2];
        for (int j = LOG - 1; j >= 0; j--)
            if (best[j][a] < x) a = up[j][a];
        if (a == 0) {
            answers.push_back(-1);
            continue;
        }
        if (depth[a] < depth[b]) std::swap(a, b);
        int gap = depth[a] - depth[b];
        for (int j = 0; j < LOG; j++)
            if (gap >> j & 1) a = up[j][a];
        if (a != b) {
            for (int j = LOG - 1; j >= 0; j--)
                if (up[j][a] != up[j][b]) {
                    a = up[j][a];
                    b = up[j][b];
                }
            a = up[0][a];
        }

        answers.push_back(a ? a : -1);  // viz: answer
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> limit(n + 1, 0), boss(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> limit[i];
    for (int i = 2; i <= n; i++) cin >> boss[i];
    vector<array<int, 3>> requests(q);
    for (auto& r : requests) cin >> r[0] >> r[1] >> r[2];
    for (int answer : lowestSigners(n, boss, limit, requests)) cout << answer << '\n';
    return 0;
}
