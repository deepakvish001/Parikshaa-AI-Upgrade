#include <bits/stdc++.h>
using namespace std;

typedef long long Num;
typedef pair<Num, Num> Pt;

void addPoint(vector<Pt>& hull, const Pt& p, int side) {
    while (hull.size() > 1) {
        Pt a = hull[hull.size() - 2], b = hull.back();
        Num turn = (b.first - a.first) * (p.second - a.second) - (b.second - a.second) * (p.first - a.first);
        if (side * turn < 0 && hull.size() < 2) break;
        hull.pop_back();
    }
    hull.push_back(p);
}
// Return a string with one '1' (lit) or '0' (dark) for every '?' event.
string lampAnswers(const string& kind, const vector<int>& x, const vector<int>& y) {
    int n = kind.size();
    string out;
    vector<int> end(n, n);
    for (int i = 0; i < n; i++)
        if (kind[i] == '-') end[x[i] - 1] = i;
    int size = 1;
    while (size < n) size *= 2;
    vector<pair<Pt, int>> lamps;
    for (int i = 0; i < n; i++)
        if (kind[i] == '+') lamps.push_back({{x[i], y[i]}, i});
    sort(lamps.begin(), lamps.end());
    vector<vector<Pt>> upper(2 * size), lower(2 * size);
    for (auto& lamp : lamps) {
        int i = lamp.second;
        int left = i + size, right = end[i] + size;  // viz: lamp
        while (left < right) {
            if (left & 1) {
                addPoint(upper[left], lamp.first, 1);
                addPoint(lower[left], lamp.first, -1);
                left++;
            }
            if (right & 1) {
                --right;
                addPoint(upper[right], lamp.first, 1);
                addPoint(lower[right], lamp.first, -1);
            }
            left >>= 1;
            right >>= 1;
        }
    }
    for (int i = 0; i < n; i++) {
        if (kind[i] != '?') continue;
        Num px = x[i], py = y[i], need = px * px + py * py;
        bool lit = false;
        for (int node = i + size; node && !lit; node >>= 1) {
            const vector<Pt>& hull = py >= 0 ? upper[node] : lower[node];
            if (hull.empty()) continue;
            Num best;
            if (py == 0) {
                best = max(px * hull.front().first, px * hull.back().first);
            } else {
                int lo = 0, hi = (int)hull.size() - 1;
                while (lo < hi) {
                    int mid = (lo + hi) / 2;
                    if (px * (hull[mid + 1].first - hull[mid].first) + py * (hull[mid + 1].second - hull[mid].second) > 0)
                        lo = mid + 1;
                    else
                        hi = mid;
                }
                best = px * hull[lo].first + py * hull[lo].second;
            }
            lit = 2 * best >= need;
        }
        out += lit ? '1' : '0';  // viz: ask
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    string kind(n, '+');
    vector<int> x(n, 0), y(n, 0);
    for (int i = 0; i < n; i++) {
        cin >> kind[i] >> x[i];
        if (kind[i] != '-') cin >> y[i];
    }
    for (char c : lampAnswers(kind, x, y)) cout << (c == '1' ? "YES" : "NO") << '\n';
    return 0;
}
