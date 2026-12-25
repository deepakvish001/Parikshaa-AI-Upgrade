#include <bits/stdc++.h>
using namespace std;

// Each trail is {a, b, w}.
long long countTreks(int n, const vector<array<int, 3>>& trails) {
    vector<array<int, 3>> order = trails;
    sort(order.begin(), order.end(), [](const array<int, 3>& x, const array<int, 3>& y) { return x[2] > y[2]; });
    int words = n / 64 + 1;
    vector<uint64_t> reach((size_t)(n + 1) * words, 0), old;
    vector<int> slot(n + 1, -1), used;
    size_t i = 0;
    while (i < order.size()) {
        size_t j = i;
        while (j < order.size() && order[j][2] == order[i][2]) j++;
        used.clear();
        for (size_t k = i; k < j; k++) {
            for (int side = 0; side < 2; side++) {
                int camp = order[k][side];
                if (slot[camp] >= 0) continue;
                slot[camp] = used.size();
                used.push_back(camp);
            }
        }
        old.resize(used.size() * words);
        for (size_t s = 0; s < used.size(); s++)
            copy_n(reach.begin() + (size_t)used[s] * words, words, old.begin() + s * words);
        for (size_t k = i; k < j; k++) {
            int a = order[k][0], b = order[k][1];
            for (int w = 0; w < words; w++) {
                reach[(size_t)a * words + w] |= old[(size_t)slot[b] * words + w];
                reach[(size_t)b * words + w] |= old[(size_t)slot[a] * words + w];
            }
            reach[(size_t)a * words + b / 64] |= 1ULL << (b % 64);  // viz: join
            reach[(size_t)b * words + a / 64] |= 1ULL << (a % 64);
        }
        for (int camp : used) slot[camp] = -1;
        i = j;
    }
    long long total = 0;
    for (int camp = 1; camp <= n; camp++) {
        for (int w = 0; w < words; w++) total += __builtin_popcountll(reach[(size_t)camp * words + w]);
        if (reach[(size_t)camp * words + camp / 64] >> (camp % 64) & 1) total--;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> trails(m);
    for (auto& t : trails) cin >> t[0] >> t[1] >> t[2];
    cout << countTreks(n, trails) << '\n';
    return 0;
}
