#include <bits/stdc++.h>
using namespace std;

// best {limit, x} on the low bits 0..b for the codes a[l..r-1]
static pair<int, int> solve(const vector<int>& a, int l, int r, int b, int k) {
    if (b < 0) return {0, 0};
    if (k == 1) return {0, a[l] & (int)((2u << b) - 1)};  // viz: one
    int start = (int)(((unsigned)(a[l] >> (b + 1)) << (b + 1)) | (1u << b));
    int m = lower_bound(a.begin() + l, a.begin() + r, start) - a.begin();  // viz: split
    pair<int, int> best = {2147483647, 2147483647};
    bool fits = false;
    if (k <= m - l && (m - l >= r - m || k > r - m)) {
        fits = true;
        best = std::min(best, solve(a, l, m, b - 1, k));
    }
    if (k <= r - m && (r - m > m - l || k > m - l)) {
        fits = true;
        pair<int, int> p = solve(a, m, r, b - 1, k);
        best = std::min(best, {p.first, p.second | (1 << b)});
    }
    if (!fits) {
        pair<int, int> p = solve(a, m, r, b - 1, k - (m - l));
        best = std::min(best, {p.first | (1 << b), p.second});
        pair<int, int> q = solve(a, l, m, b - 1, k - (r - m));
        best = std::min(best, {q.first | (1 << b), q.second | (1 << b)});
    }
    return best;  // viz: pick
}

pair<int, int> softDial(int n, int k, vector<int> a) {
    sort(a.begin(), a.end());
    int top = -1;
    while ((a.back() >> (top + 1)) > 0) top++;
    return solve(a, 0, n, top, k);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    pair<int, int> answer = softDial(n, k, a);
    cout << answer.first << ' ' << answer.second << '\n';
    return 0;
}
