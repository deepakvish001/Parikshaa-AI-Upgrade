#include <bits/stdc++.h>
using namespace std;

pair<long long, long long> lineOf(long long dx, long long dy) {
    long long g = std::__gcd(llabs(dx), llabs(dy));
    dx /= g;
    dy /= g;
    if (dx < 0 || (dx == 0 && dy < 0)) {
        dx = -dx;
        dy = -dy;
    }
    return {dx, dy};
}

int mostTrees(long long wx, long long wy, const vector<long long>& x, const vector<long long>& y) {
    map<pair<long long, long long>, int> seen;
    for (size_t i = 0; i < x.size(); i++) {
        seen[lineOf(x[i] - wx, y[i] - wy)]++;  // viz: tree
    }
    int best = 0;
    for (auto& [key, c] : seen) {
        auto other = seen.find(lineOf(-key.second, key.first));
        best = max(best, c + (other == seen.end() ? 0 : other->second));
    }
    return best;
}

int main() {
    int n;
    long long wx, wy;
    cin >> n >> wx >> wy;
    vector<long long> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    cout << mostTrees(wx, wy, x, y) << '\n';
    return 0;
}
