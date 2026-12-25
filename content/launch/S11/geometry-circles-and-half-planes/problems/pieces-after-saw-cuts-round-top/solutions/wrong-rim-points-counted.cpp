#include <bits/stdc++.h>
using namespace std;

// cuts[i] is {x1, y1, x2, y2}. Return the number of pieces.
long long countPieces(int R, const vector<array<int, 4>>& cuts) {
    set<array<long long, 3>> known;
    vector<array<long long, 3>> done;
    vector<double> seen;
    long long pieces = 1, limit = (long long)R * R;
    for (const auto& cut : cuts) {
        long long a = cut[3] - cut[1], b = cut[0] - cut[2];
        long long c = a * cut[0] + b * cut[1];
        long long g = std::gcd(std::gcd(a, b), c);
        if (a < 0 || (a == 0 && b < 0)) g = -g;
        a /= g; b /= g; c /= g;
        if (c * c >= limit * (a * a + b * b) || known.count({a, b, c})) continue;
        seen.clear();
        for (const auto& old : done) {
            long long d = old[0], e = old[1], f = old[2];
            long long det = a * e - d * b;
            if (det == 0) continue;
            long long px = c * e - f * b, py = a * f - d * c;
            if (px * px + py * py <= limit * det * det)
                seen.push_back((b ? (double)px / det : (double)py / det) + 0.0);
        }
        sort(seen.begin(), seen.end());
        pieces += 1 + (unique(seen.begin(), seen.end()) - seen.begin());  // viz: add
        known.insert({a, b, c});
        done.push_back({a, b, c});
    }
    return pieces;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, R;
    cin >> n >> R;
    vector<array<int, 4>> cuts(n);
    for (auto& cut : cuts)
        for (int& v : cut) cin >> v;
    cout << countPieces(R, cuts) << '\n';
    return 0;
}
