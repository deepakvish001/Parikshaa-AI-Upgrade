#include <bits/stdc++.h>
using namespace std;

long long countSpots(int W, int H, int a, int b, const vector<pair<int, int>>& taps) {
    int k = taps.size();
    vector<array<int, 4>> boxes(1 << k);
    boxes[0] = {-1000000, 1000000, -1000000, 1000000};
    long long total = 0;
    for (int mask = 1; mask < (1 << k); mask++) {
        auto [x, y] = taps[__builtin_ctz(mask)];
        array<int, 4> box = boxes[mask & (mask - 1)];
        box[0] = max(box[0], x - a + 1);
        box[1] = min(box[1], x);
        box[2] = max(box[2], y - b + 1);
        box[3] = min(box[3], y);
        boxes[mask] = box;
        long long area = (long long)max(0, box[1] - box[0] + 1) * max(0, box[3] - box[2] + 1);
        int size = __builtin_popcount(mask);
        long long weight = size % 2 == 0 ? size - 1 : 1 - size;
        total += weight * area;  // viz: add
    }
    return total;
}

int main() {
    int W, H, a, b, k;
    cin >> W >> H >> a >> b >> k;
    vector<pair<int, int>> taps(k);
    for (auto& t : taps) cin >> t.first >> t.second;
    cout << countSpots(W, H, a, b, taps) << '\n';
    return 0;
}
