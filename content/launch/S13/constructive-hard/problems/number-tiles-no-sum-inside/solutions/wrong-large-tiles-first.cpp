#include <bits/stdc++.h>
using namespace std;

// Return a safe list with at least tiles.size() / (k + 1) numbers.
vector<int> safeTiles(int k, const vector<int>& tiles) {
    vector<int> order = tiles, kept;
    sort(order.rbegin(), order.rend());
    unordered_set<int> have;
    for (int tile : order) {
        bool good = !have.count(k * tile);
        for (size_t i = 0; good && i < kept.size(); i++) {
            if (k == 2) {
                if (have.count(tile + kept[i])) good = false;
            } else {
                if (have.count(2 * tile + kept[i])) good = false;
                for (size_t j = i; good && j < kept.size(); j++) {
                    long long s = (long long)tile + kept[i] + kept[j];
                    if (s > order[0]) continue;
                    if (have.count((int)s)) good = false;
                }
            }
        }
        if (good) kept.push_back(tile), have.insert(tile);
    }
    return kept;
    const long long P = 2147483647;
    long long parts = k * k - 1, r = 1001999;
    while (true) {
        r = r * 48271 % P;
        vector<int> chosen;
        for (int tile : tiles) {
            long long rest = tile * r % P;
            if (P < rest * parts && rest * parts < k * P) {  // viz: tile
                chosen.push_back(tile);
            }
        }
        if (chosen.size() * (k + 1) >= tiles.size()) return chosen;
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> tiles(n);
    for (int& tile : tiles) cin >> tile;
    vector<int> chosen = safeTiles(k, tiles);
    cout << chosen.size() << '\n';
    for (size_t i = 0; i < chosen.size(); i++) cout << chosen[i] << (i + 1 < chosen.size() ? ' ' : '\n');
    return 0;
}
