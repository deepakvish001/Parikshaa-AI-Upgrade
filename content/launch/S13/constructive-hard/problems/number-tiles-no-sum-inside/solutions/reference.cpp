#include <bits/stdc++.h>
using namespace std;

// Return a safe list with at least tiles.size() / (k + 1) numbers.
vector<int> safeTiles(int k, const vector<int>& tiles) {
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
