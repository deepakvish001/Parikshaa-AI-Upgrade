#include <bits/stdc++.h>
using namespace std;

long long scoreAt(long long x, int k, const vector<int>& p, const vector<int>& w, const vector<int>& c, vector<long long>& t) {
    for (size_t i = 0; i < p.size(); i++) t[i] = (long long)w[i] * llabs(x - p[i]) + c[i];
    nth_element(t.begin(), t.begin() + (k - 1), t.end(), greater<long long>());
    long long sum = 0;
    for (int i = 0; i < k; i++) sum += t[i];
    return sum;
}

// Return {x, score}: the smallest integer x with the smallest score.
pair<long long, long long> bestDispatch(int n, int k, const vector<int>& p, const vector<int>& w, const vector<int>& c) {
    vector<long long> t(n);
    long long lo = *min_element(p.begin(), p.end()), hi = *max_element(p.begin(), p.end());
    while (lo < hi) {
        long long mid = lo + (hi - lo) / 2;
        long long here = scoreAt(mid, k, p, w, c, t), right = scoreAt(mid + 1, k, p, w, c, t);  // viz: probe
        if (here <= right) hi = mid;
        else lo = mid + 1;
    }
    return {lo, scoreAt(lo, k, p, w, c, t)};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> p(n), w(n), c(n);
    for (int i = 0; i < n; i++) cin >> p[i] >> w[i] >> c[i];
    auto [x, s] = bestDispatch(n, k, p, w, c);
    cout << x << ' ' << s << '\n';
    return 0;
}
