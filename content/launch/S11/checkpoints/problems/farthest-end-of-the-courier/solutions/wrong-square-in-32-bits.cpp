#include <bits/stdc++.h>
using namespace std;

typedef pair<long long, long long> P;

long long turn(const P& a, const P& b, const P& c) {
    return (b.first - a.first) * (c.second - a.second) - (b.second - a.second) * (c.first - a.first);
}

vector<P> halfHull(const vector<P>& points) {
    vector<P> chain;
    for (const P& p : points) {
        while (chain.size() > 1 && turn(chain[chain.size() - 2], chain.back(), p) <= 0) chain.pop_back();
        chain.push_back(p);
    }
    chain.pop_back();
    return chain;
}

// letters[i] is a list of moves (dx, dy). Return the largest x*x + y*y over one move from each letter.
long long farthestSquare(vector<vector<pair<long long, long long>>>& letters) {
    long long px = 0, py = 0;
    vector<P> edges;
    for (auto& points : letters) {
        sort(points.begin(), points.end());
        points.erase(unique(points.begin(), points.end()), points.end());
        px += points[0].first;
        py += points[0].second;
        if (points.size() < 2) continue;
        vector<P> hull = halfHull(points);
        vector<P> back(points.rbegin(), points.rend());
        for (const P& p : halfHull(back)) hull.push_back(p);
        for (size_t i = 0; i < hull.size(); i++) {
            P next_ = hull[(i + 1) % hull.size()];
            edges.push_back({next_.first - hull[i].first, next_.second - hull[i].second});
        }
    }
    auto later = [](const P& e) { return e.first < 0 || (e.first == 0 && e.second < 0); };
    sort(edges.begin(), edges.end(), [&](const P& a, const P& b) {
        if (later(a) != later(b)) return later(b);
        return a.first * b.second - a.second * b.first > 0;
    });
    long long best = px * px + py * py;
    for (auto& [dx, dy] : edges) {
        px += dx;
        py += dy;
        best = max(best, (long long)(int)((unsigned)px * (unsigned)px + (unsigned)py * (unsigned)py));
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int g;
    cin >> g;
    vector<vector<pair<long long, long long>>> letters(g);
    for (auto& moves : letters) {
        int c;
        cin >> c;
        moves.resize(c);
        for (auto& [dx, dy] : moves) cin >> dx >> dy;
    }
    cout << farthestSquare(letters) << '\n';
    return 0;
}
