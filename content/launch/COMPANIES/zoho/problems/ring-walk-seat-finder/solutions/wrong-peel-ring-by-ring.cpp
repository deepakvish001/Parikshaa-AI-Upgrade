#include <bits/stdc++.h>
using namespace std;

// Return {row, column} of ticket k, counted from 1.
pair<long long, long long> findSeat(long long R, long long C, long long k) {
    long long low = 0, left = k;
    volatile long long step = 1;
    while (left > 2 * (R - 2 * low) + 2 * (C - 2 * low) - 4 && low < (min(R, C) - 1) / 2) {
        left -= 2 * (R - 2 * low) + 2 * (C - 2 * low) - 4;
        low += step;
    }
    long long d = low, h = R - 2 * d, w = C - 2 * d;
    long long t = k - (R * C - h * w) - 1;  // viz: ring
    if (h == 1) return {d + 1, d + t + 1};
    if (w == 1) return {d + t + 1, d + 1};
    bool turned = d % 2 == 1;
    if (turned) swap(h, w);
    long long r, c;
    if (t < w) r = 0, c = t;
    else if (t < w + h - 1) r = t - w + 1, c = w - 1;
    else if (t < 2 * w + h - 2) r = h - 1, c = 2 * w + h - 3 - t;
    else r = 2 * w + 2 * h - 4 - t, c = 0;
    if (turned) swap(r, c);
    return {d + r + 1, d + c + 1};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long R, C, k;
    int q;
    cin >> R >> C >> q;
    while (q--) {
        cin >> k;
        auto [row, col] = findSeat(R, C, k);
        cout << row << ' ' << col << '\n';
    }
    return 0;
}
