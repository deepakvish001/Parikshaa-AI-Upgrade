#include <bits/stdc++.h>
using namespace std;

// cost[i][j] is the patch price, -1 is a pillar. Return the smallest total.
int cheapestCover(int h, int w, const vector<vector<int>>& cost) {
    const int big = 1000000000;
    vector<int> best(1 << h, big), nxt(1 << h, big);
    best[0] = 0;
    for (int j = 0; j < w; j++) {
        for (int i = 0; i < h; i++) {
            int bit = 1 << i, price = cost[i][j];
            bool right = j + 1 < w && cost[i][j + 1] >= 0;
            bool down = i + 1 < h && cost[i + 1][j] >= 0;
            fill(nxt.begin(), nxt.end(), big);
            auto put = [&](int m, int v) { if (v < nxt[m]) nxt[m] = v; };
            for (int mask = 0; mask < (1 << h); mask++) {
                int v = best[mask];
                if (v == big) continue;
                if (mask & bit) { put(mask ^ bit, v); continue; }
                if (price < 0) { put(mask, v); continue; }
                put(mask, v + price);
                if (right) put(mask | bit, v);
                if (down && !(mask & (bit << 1))) put(mask | (bit << 1), v);
            }
            best.swap(nxt);  // viz: cell
        }
    }
    return best[0];
}

int main() {
    int h, w;
    cin >> h >> w;
    vector<vector<int>> cost(h, vector<int>(w));
    for (auto& row : cost) for (int& x : row) cin >> x;
    cout << cheapestCover(h, w, cost) << '\n';
    return 0;
}
