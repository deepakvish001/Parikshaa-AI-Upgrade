#include <bits/stdc++.h>
using namespace std;

struct Mast { long long dx, dy, g, h; };
// masts[i] is {x, y, h}. Return how many tops are seen from (0, 0).
int visibleTops(const vector<array<long long, 3>>& masts) {
    vector<Mast> rays;
    rays.reserve(masts.size());
    for (const auto& m : masts) {
        long long g = __gcd(llabs(m[0]), llabs(m[1]));
        rays.push_back({m[0] / g, m[1] / g, g, m[2]});
    }
    sort(rays.begin(), rays.end(), [](const Mast& a, const Mast& b) {
        if (a.dx != b.dx) return a.dx < b.dx;
        if (a.dy != b.dy) return a.dy < b.dy;
        return a.g < b.g;
    });
    int seen = 0;
    long long bestH = 0, bestG = 1;
    for (size_t i = 0; i < rays.size(); i++) {
        if (i == 0 || rays[i].dx != rays[i - 1].dx || rays[i].dy != rays[i - 1].dy) {
            bestH = 0;
            bestG = 1;
        }
        if ((int)rays[i].h * (int)bestG > (int)bestH * (int)rays[i].g) {
            seen++;
            bestH = rays[i].h;
            bestG = rays[i].g;
        }
    }
    return seen;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<array<long long, 3>> masts(n);
    for (auto& m : masts) cin >> m[0] >> m[1] >> m[2];
    cout << visibleTops(masts) << '\n';
    return 0;
}
