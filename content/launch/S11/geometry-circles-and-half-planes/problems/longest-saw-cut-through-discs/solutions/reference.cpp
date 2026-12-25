#include <bits/stdc++.h>
using namespace std;

// discs[i] is {y, r}. Return the largest total length.
double bestCut(const vector<pair<int, int>>& discs) {
    vector<int> marks;
    for (auto [y, r] : discs) {
        marks.push_back(y - r);
        marks.push_back(y + r);
    }
    sort(marks.begin(), marks.end());
    marks.erase(unique(marks.begin(), marks.end()), marks.end());
    double best = 0;
    vector<pair<double, double>> inside;
    for (size_t g = 0; g + 1 < marks.size(); g++) {
        inside.clear();
        for (auto [y, r] : discs)
            if (y - r <= marks[g] && y + r >= marks[g + 1]) inside.push_back({(double)y, (double)r * r});
        if (inside.empty()) continue;
        double a = marks[g], b = marks[g + 1];
        for (int step = 0; step < 50; step++) {
            double t = (a + b) / 2, slope = 0;
            for (auto [y, rr] : inside) slope += (y - t) / sqrt(rr - (t - y) * (t - y));
            if (slope > 0) a = t;
            else b = t;
        }
        double t = (a + b) / 2, total = 0;
        for (auto [y, rr] : inside) total += 2 * sqrt(fmax(0.0, rr - (t - y) * (t - y)));
        best = fmax(best, total);  // viz: gap
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<int, int>> discs(n);
    for (auto& d : discs) cin >> d.first >> d.second;
    cout << fixed << setprecision(9) << bestCut(discs) << '\n';
    return 0;
}
