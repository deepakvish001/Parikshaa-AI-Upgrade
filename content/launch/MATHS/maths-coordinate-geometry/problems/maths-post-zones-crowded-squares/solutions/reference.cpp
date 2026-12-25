#include <bits/stdc++.h>
using namespace std;

// zones[i] is {x1, y1, x2, y2}. Return {crowded area, largest depth}.
pair<int, int> crowdedArea(int n, int k, const vector<array<int, 4>>& zones) {
    static int diff[1001][1001];
    for (int i = 0; i < n; i++) {
        auto [x1, y1, x2, y2] = zones[i];
        diff[y1][x1]++;  // viz: mark
        diff[y1][x2]--;
        diff[y2][x1]--;
        diff[y2][x2]++;
    }
    int area = 0, deepest = 0;
    for (int y = 0; y < 1001; y++) {
        for (int x = 0; x < 1001; x++) {
            if (x > 0) diff[y][x] += diff[y][x - 1];
        }
    }
    for (int y = 0; y < 1001; y++) {
        for (int x = 0; x < 1001; x++) {
            if (y > 0) diff[y][x] += diff[y - 1][x];
            if (diff[y][x] >= k) area++;
            if (diff[y][x] > deepest) deepest = diff[y][x];
        }
    }
    return {area, deepest};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<array<int, 4>> zones(n);
    for (auto& z : zones) cin >> z[0] >> z[1] >> z[2] >> z[3];
    auto [area, deepest] = crowdedArea(n, k, zones);
    cout << area << ' ' << deepest << '\n';
    return 0;
}
