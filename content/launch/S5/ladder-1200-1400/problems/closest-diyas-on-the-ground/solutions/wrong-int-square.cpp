#include <bits/stdc++.h>
using namespace std;

// Wrong: the same divide and conquer, but dx and dy are int, and dx * dx is computed in int.
// A gap of 2000000 gives 4 * 10^12, which overflows int, so far-apart diyas can look close.
typedef pair<int, int> Pt;

int sqi(int v) { return v * v; }

long long closest(vector<Pt>& a, int lo, int hi, vector<Pt>& tmp) {
    int n = hi - lo;
    if (n <= 3) {
        long long best = LLONG_MAX;
        for (int i = lo; i < hi; i++)
            for (int j = i + 1; j < hi; j++) best = min(best, (long long)(sqi(a[i].first - a[j].first) + sqi(a[i].second - a[j].second)));
        sort(a.begin() + lo, a.begin() + hi, [](const Pt& p, const Pt& q) { return p.second < q.second; });
        return best;
    }
    int mid = lo + n / 2;
    int midx = a[mid].first;
    long long best = min(closest(a, lo, mid, tmp), closest(a, mid, hi, tmp));
    merge(a.begin() + lo, a.begin() + mid, a.begin() + mid, a.begin() + hi, tmp.begin() + lo,
          [](const Pt& p, const Pt& q) { return p.second < q.second; });
    copy(tmp.begin() + lo, tmp.begin() + hi, a.begin() + lo);
    vector<Pt> strip;
    for (int i = lo; i < hi; i++)
        if ((long long)sqi(a[i].first - midx) < best) strip.push_back(a[i]);
    for (size_t i = 0; i < strip.size(); i++)
        for (size_t j = i + 1; j < strip.size(); j++) {
            int dy = strip[j].second - strip[i].second;
            if ((long long)sqi(dy) >= best) break;
            best = min(best, (long long)(sqi(strip[j].first - strip[i].first) + sqi(dy)));
        }
    return best;
}

int main() {
    int n;
    cin >> n;
    vector<Pt> pts(n);
    for (auto& p : pts) cin >> p.first >> p.second;
    sort(pts.begin(), pts.end());
    vector<Pt> tmp(n);
    cout << closest(pts, 0, n, tmp) << '\n';
    return 0;
}
