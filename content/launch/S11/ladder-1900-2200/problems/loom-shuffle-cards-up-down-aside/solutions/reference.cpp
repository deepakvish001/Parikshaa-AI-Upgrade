#include <bits/stdc++.h>
using namespace std;

// An arrangement is one number: 4 bits per thread. Packed values are code * 32 + cards used.
static vector<pair<long long, long long>> spread(long long start, const vector<vector<int>>& cards, int from, int step, int how) {
    vector<long long> all{start * 32};
    int t = cards[0].size();
    for (int k = 0; k < how; k++) {
        const vector<int>& p = cards[from + k * step];  // viz: card
        int up[16], down[16];
        for (int h = 0; h < t; h++) {
            up[h] = p[h] - 1;
            down[p[h] - 1] = h;
        }
        size_t have = all.size();
        all.resize(have * 3);
        for (size_t i = 0; i < have; i++) {
            long long code = all[i] / 32, a = 0, b = 0;
            for (int x = 0; x < t; x++) {
                int h = (code >> (4 * x)) & 15;
                a |= (long long)up[h] << (4 * x);
                b |= (long long)down[h] << (4 * x);
            }
            int used = all[i] % 32 + 1;
            all[have + 2 * i] = a * 32 + used;
            all[have + 2 * i + 1] = b * 32 + used;
        }
    }
    sort(all.begin(), all.end());
    vector<pair<long long, long long>> best;  // (code * 32 + fewest, ways)
    for (size_t i = 0; i < all.size(); i++) {
        if (!best.empty() && best.back().first / 32 == all[i] / 32) {
            if (best.back().first == all[i]) best.back().second++;
        } else {
            best.push_back({all[i], 1});
        }
    }
    return best;
}
// Return {cards used, ways}, or {-1, 0}.
pair<int, long long> fewestCards(const vector<int>& goal, const vector<vector<int>>& cards) {
    int t = goal.size(), n = cards.size(), half = n / 2;
    long long start = 0, end = 0;
    for (int x = 0; x < t; x++) {
        start |= (long long)x << (4 * x);
        end |= (long long)(goal[x] - 1) << (4 * x);
    }
    auto first = spread(start, cards, 0, 1, half);
    auto second = spread(end, cards, n - 1, -1, n - half);
    int best = -1;
    long long total = 0;
    size_t j = 0;
    for (auto& [packed, ways] : first) {
        long long code = packed / 32;
        while (j < second.size() && second[j].first / 32 < code) j++;
        if (j == second.size() || second[j].first / 32 != code) continue;
        int need = packed % 32 + second[j].first % 32;
        if (best < 0 || need < best) {
            best = need;
            total = 0;
        }
        if (need == best) total += ways * second[j].second;
    }
    return {best, total};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, t;
    cin >> n >> t;
    vector<int> goal(t);
    for (int& x : goal) cin >> x;
    vector<vector<int>> cards(n, vector<int>(t));
    for (auto& card : cards)
        for (int& x : card) cin >> x;
    auto [best, ways] = fewestCards(goal, cards);
    if (best < 0) cout << -1 << '\n';
    else cout << best << ' ' << ways << '\n';
    return 0;
}
