#include <bits/stdc++.h>
using namespace std;

// Rope i runs from (ax[i], ay[i]) to (bx[i], by[i]). Return the number of bells.
int countBells(const vector<long long>& ax, const vector<long long>& ay, const vector<long long>& bx, const vector<long long>& by) {
    int n = ax.size();
    vector<array<long long, 3>> bells;
    for (int i = 0; i < n; i++) {
        long long rx = bx[i] - ax[i], ry = by[i] - ay[i];
        for (int j = 0; j < i; j++) {
            long long sx = bx[j] - ax[j], sy = by[j] - ay[j];
            long long den = rx * sy - ry * sx;
            if (den == 0) {
                if ((ax[i] == ax[j] && ay[i] == ay[j]) || (ax[i] == bx[j] && ay[i] == by[j])) bells.push_back({ax[i], ay[i], 1});
                if ((bx[i] == ax[j] && by[i] == ay[j]) || (bx[i] == bx[j] && by[i] == by[j])) bells.push_back({bx[i], by[i], 1});
                continue;
            }
            long long t = (ax[j] - ax[i]) * sy - (ay[j] - ay[i]) * sx;
            long long u = (ax[j] - ax[i]) * ry - (ay[j] - ay[i]) * rx;
            if (den < 0) den = -den, t = -t, u = -u;
            if (t < 0 || t > den || u < 0 || u > den) continue;
            long long x = ax[i] * den + rx * t, y = ay[i] * den + ry * t;
            long long g = std::gcd(std::gcd(x, y), den);
            bells.push_back({x / g, y / g, den / g});  // viz: bell
        }
    }
    sort(bells.begin(), bells.end());
    return unique(bells.begin(), bells.end()) - bells.begin();
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> ax(n), ay(n), bx(n), by(n);
    for (int i = 0; i < n; i++) cin >> ax[i] >> ay[i] >> bx[i] >> by[i];
    cout << countBells(ax, ay, bx, by) << '\n';
    return 0;
}
