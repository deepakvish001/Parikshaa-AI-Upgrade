#include <bits/stdc++.h>
using namespace std;

static int up[16][30005], low[16][30005];

// rating[i] is the arrester on pole i. Each strike is {u, w}. Return one number per strike.
vector<int> surgeLeft(int n, const vector<int>& parent, const vector<int>& rating, const vector<pair<int, int>>& strikes) {
    int levels = 1;
    while ((1 << levels) <= n) levels++;
    for (int i = 1; i <= n; i++) {
        up[0][i] = i == 1 ? 0 : parent[i];
        low[0][i] = rating[i];
    }
    for (int k = 1; k < levels; k++)
        for (int i = 1; i <= n; i++) {
            up[k][i] = up[k - 1][up[k - 1][i]];
            low[k][i] = std::min(low[k - 1][i], low[k - 1][up[k - 1][i]]);
        }
    vector<int> answers;
    for (auto [u, w] : strikes) {
        int x = up[0][u];
        while (w > 0) {
            for (int k = levels - 1; k >= 0; k--)
                if (low[k][x] > w) x = up[k][x];
            if (x == 0) break;
            w %= rating[x];  // viz: act
            x = up[0][x];
        }
        answers.push_back(w);  // viz: end
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> parent(n + 1, 0), rating(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int i = 1; i <= n; i++) cin >> rating[i];
    vector<pair<int, int>> strikes(q);
    for (auto& [u, w] : strikes) cin >> u >> w;
    for (int left : surgeLeft(n, parent, rating, strikes)) cout << left << '\n';
    return 0;
}
