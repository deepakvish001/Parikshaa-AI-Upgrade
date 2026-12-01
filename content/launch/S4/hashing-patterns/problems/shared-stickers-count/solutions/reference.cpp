#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> a(n), b(m);
    for (auto &x : a) cin >> x;
    for (auto &y : b) cin >> y;
    // left[x] = how many of Riya's stickers with id x are still unused.
    unordered_map<long long, int> left;
    left.reserve(2 * n + 1);
    for (long long x : a) left[x]++;
    int pages = 0;
    for (int j = 0; j < m; j++) {
        long long y = b[j];
        auto it = left.find(y);
        if (it == left.end() || it->second == 0) {
            // Riya has no unused copy of this id left: this sticker of Kabir's stays alone.
            continue;  // viz: miss
        }
        // Use 1 of Riya's copies for this page, so it cannot be used again.
        it->second--;
        pages++;  // viz: match
    }
    cout << pages << "\n";
    return 0;
}
