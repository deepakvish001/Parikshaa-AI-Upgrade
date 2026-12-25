#include <bits/stdc++.h>
using namespace std;

using Money = long long;

// crystal[1..n], sale[1..n]; index 0 is not used
long long bestTour(int n, const vector<int>& crystal, const vector<int>& sale) {
    struct Stage { int end, low, high; };  // the cut before the stage is in low..high
    vector<vector<Stage>> pairs(4096);
    vector<pair<int, int>> chain, fresh;
    for (int i = 1; i <= n; i++) {
        fresh.assign(1, {crystal[i], i - 1});
        for (auto [old, high] : chain) {
            int wider = old | crystal[i];
            if (wider == fresh.back().first) continue;
            pairs[fresh.back().first].push_back({i, high + 1, fresh.back().second});
            fresh.push_back({wider, high});
        }
        pairs[fresh.back().first].push_back({i, 0, fresh.back().second});
        swap(chain, fresh);
    }
    vector<Money> best(n + 1, -1);
    best[0] = 0;
    for (const auto& row : pairs) {
        int block = -1, at = 0;
        Money most = -1;
        for (const Stage& s : row) {
            if (s.low != block) block = at = s.low, most = -1;
            for (; at <= s.high; at++) most = max(most, best[at]);
            if (most >= 0) best[s.end] = max(best[s.end], most + sale[s.end]);  // viz: end
        }
    }
    return best[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> crystal(n + 1, 0), sale(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> crystal[i];
    for (int i = 1; i <= n; i++) cin >> sale[i];
    cout << bestTour(n, crystal, sale) << '\n';
    return 0;
}
