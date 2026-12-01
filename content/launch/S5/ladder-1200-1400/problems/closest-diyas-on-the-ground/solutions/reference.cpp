#include <bits/stdc++.h>
using namespace std;

typedef long long ll;
typedef pair<ll, ll> Pt;  // (x, y)

const ll INF = LLONG_MAX;

ll sq(ll v) { return v * v; }

// a[lo..hi) is sorted by x on entry and sorted by y on return. tmp is scratch space.
// Returns the smallest squared distance inside a[lo..hi). Depth is about log2(n).
ll closest(vector<Pt>& a, int lo, int hi, vector<Pt>& tmp) {
    int n = hi - lo;
    if (n <= 3) {
        ll best = INF;
        for (int i = lo; i < hi; i++)
            for (int j = i + 1; j < hi; j++) best = min(best, sq(a[i].first - a[j].first) + sq(a[i].second - a[j].second));
        sort(a.begin() + lo, a.begin() + hi, [](const Pt& p, const Pt& q) { return p.second < q.second; });
        return best;  // viz: base
    }
    int mid = lo + n / 2;
    ll midx = a[mid].first;  // the dividing line x = midx
    ll bl = closest(a, lo, mid, tmp);
    ll br = closest(a, mid, hi, tmp);
    ll best = min(bl, br);
    // Merge the two halves by y.
    merge(a.begin() + lo, a.begin() + mid, a.begin() + mid, a.begin() + hi, tmp.begin() + lo,
          [](const Pt& p, const Pt& q) { return p.second < q.second; });
    copy(tmp.begin() + lo, tmp.begin() + hi, a.begin() + lo);
    // The strip: diyas within sqrt(best) of the line, in y order.
    vector<Pt> strip;
    for (int i = lo; i < hi; i++)
        if (sq(a[i].first - midx) < best) strip.push_back(a[i]);
    for (size_t i = 0; i < strip.size(); i++)
        for (size_t j = i + 1; j < strip.size(); j++) {
            ll dy = strip[j].second - strip[i].second;
            if (dy * dy >= best) break;
            best = min(best, sq(strip[j].first - strip[i].first) + dy * dy);
        }
    return best;  // viz: combine
}

ll closestPair(vector<Pt> pts) {
    sort(pts.begin(), pts.end());
    vector<Pt> tmp(pts.size());
    return closest(pts, 0, (int)pts.size(), tmp);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<Pt> pts(n);
    for (auto& p : pts) cin >> p.first >> p.second;
    cout << closestPair(pts) << '\n';
    return 0;
}
