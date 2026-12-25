#include <bits/stdc++.h>
using namespace std;

vector<int> tileSize, frameSize;
long long asked = 0, allowed = 0;

int ask(int i, int j) {
    if (++asked > allowed) {
        puts("Too many questions");
        exit(0);
    }
    return (tileSize[i] > frameSize[j]) - (tileSize[i] < frameSize[j]);
}

// Return {tile, frame} of the k-th smallest size.
pair<int, int> kthPair(int n, int k) {
    mt19937_64 rng(chrono::steady_clock::now().time_since_epoch().count());
    vector<int> tiles(n), frames(n);
    iota(tiles.begin(), tiles.end(), 1);
    iota(frames.begin(), frames.end(), 1);
    while (true) {
        int frame = frames[rng() % frames.size()];
        vector<int> smaller, bigger, low, high;
        int partner = 0;
        for (int tile : tiles) {
            int way = ask(tile, frame);
            if (way < 0) smaller.push_back(tile);
            else if (way > 0) bigger.push_back(tile);
            else partner = tile;  // viz: try
        }
        for (int other : frames) {
            if (other == frame) continue;
            if (ask(partner, other) > 0) low.push_back(other);
            else high.push_back(other);
        }
        int rank = smaller.size() + 1;
        if (k == rank) return {partner, frame};
        if (k < rank) {
            tiles = smaller;
            frames = low;
        } else {
            tiles = bigger;
            frames = high;
            k -= rank;
        }
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    tileSize.assign(n + 1, 0);
    frameSize.assign(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> tileSize[i];
    for (int i = 1; i <= n; i++) cin >> frameSize[i];
    allowed = 30LL * n + 100;
    auto [tile, frame] = kthPair(n, k);
    cout << tile << ' ' << frame << '\n';
    return 0;
}
