#include <bits/stdc++.h>
using namespace std;

// clusters holds {s, h}. Return the number of windows, or -1.
long long restartWindows(long long k, const vector<pair<int, int>>& clusters) {
    int total = 0; long long need = 0;
    for (auto [size, keep] : clusters) {
        long long room = size - keep;
        if (room == 0) return -1;
        total += size;
        need = std::max(need, (size + room - 1) / room);  // viz: one
    }
    return std::max(need, (total + k - 1) / k);  // viz: all
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int c;
    long long k;
    cin >> c >> k;
    vector<pair<int, int>> clusters(c);
    for (auto& p : clusters) cin >> p.first >> p.second;
    cout << restartWindows(k, clusters) << '\n';
    return 0;
}
