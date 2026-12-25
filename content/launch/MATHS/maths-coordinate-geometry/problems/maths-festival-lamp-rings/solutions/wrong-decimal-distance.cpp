#include <bits/stdc++.h>
using namespace std;

// smallest integer whose square is at least s
long long rootUp(long long s) {
    long long t = (long long)sqrtl((long double)s);
    while (t * t > s) t--;
    while (t * t < s) t++;
    return t;
}

// Return q pairs {inside, partly}.
vector<pair<int, int>> lampRings(int n, int q, long long cx, long long cy, const vector<long long>& x,
                                 const vector<long long>& y, const vector<long long>& r, const vector<long long>& radius) {
    vector<long long> full, near;
    for (int i = 0; i < n; i++) {
        long long dx = x[i] - cx, dy = y[i] - cy;
        long long up = (long long)ceil(sqrt((double)(dx * dx + dy * dy)));
        full.push_back(up + r[i]);  // viz: lamp
        near.push_back(up - r[i]);
    }
    sort(full.begin(), full.end());
    sort(near.begin(), near.end());
    vector<pair<int, int>> answer;
    for (long long R : radius) {
        int inside = upper_bound(full.begin(), full.end(), R) - full.begin();
        int meets = upper_bound(near.begin(), near.end(), R) - near.begin();
        answer.push_back({inside, meets - inside});
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    long long cx, cy;
    cin >> n >> q >> cx >> cy;
    vector<long long> x(n), y(n), r(n), radius(q);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i] >> r[i];
    for (auto& R : radius) cin >> R;
    for (auto& [inside, partly] : lampRings(n, q, cx, cy, x, y, r, radius)) cout << inside << ' ' << partly << '\n';
    return 0;
}
