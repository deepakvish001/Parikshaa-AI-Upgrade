#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: keeps the directions found so far in a plain list and compares every new
// pair with all of them (cross product). With about 1.1 * 10^6 pairs and almost as many different
// directions, that is about 6 * 10^11 comparisons.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    vector<pair<long long, long long>> dirs;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++) {
            long long dx = x[j] - x[i], dy = y[j] - y[i];
            if (dx == 0 && dy == 0) continue;
            long long g = std::gcd(llabs(dx), llabs(dy));
            dx /= g;
            dy /= g;
            bool found = false;
            for (auto &d : dirs)
                if (d.first * dy - d.second * dx == 0) {
                    found = true;
                    break;
                }
            if (!found) dirs.push_back({dx, dy});
        }
    cout << dirs.size() << "\n";
    return 0;
}
