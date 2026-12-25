#include <bits/stdc++.h>
using namespace std;

typedef pair<long long, long long> Dir;

int upperSide(const Dir& d) {
    return d.second > 0 || (d.second == 0 && d.first > 0) ? 0 : 1;
}

bool before(const Dir& u, const Dir& v) {
    if (upperSide(u) != upperSide(v)) return upperSide(u) < upperSide(v);
    return u.first * v.second - u.second * v.first > 0;
}

// Return the fewest sacks that can make the blend (X, Y), or -1.
int fewestSacks(const vector<long long>& xs, const vector<long long>& ys, long long X, long long Y) {
    vector<Dir> dirs;
    for (size_t i = 0; i < xs.size(); i++) {
        Dir d(xs[i] - X, ys[i] - Y);
        if (d.first == 0 && d.second == 0) return 1;
        dirs.push_back(d);  // viz: look
    }
    sort(dirs.begin(), dirs.end(), before);
    dirs.erase(unique(dirs.begin(), dirs.end(), [](const Dir& u, const Dir& v) { return !before(u, v) && !before(v, u); }), dirs.end());
    for (const Dir& d : dirs)
        if (binary_search(dirs.begin(), dirs.end(), Dir(-d.first, -d.second), before)) return 2;
    for (size_t i = 0; i < dirs.size(); i++) {
        Dir u = dirs[(i + dirs.size() - 1) % dirs.size()], v = dirs[i];
        if (u.first * v.second - u.second * v.first <= 0) return -1;  // viz: gap
    }
    return 3;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long X, Y;
    cin >> n >> X >> Y;
    vector<long long> xs(n), ys(n);
    for (int i = 0; i < n; i++) cin >> xs[i] >> ys[i];
    cout << fewestSacks(xs, ys, X, Y) << '\n';
    return 0;
}
