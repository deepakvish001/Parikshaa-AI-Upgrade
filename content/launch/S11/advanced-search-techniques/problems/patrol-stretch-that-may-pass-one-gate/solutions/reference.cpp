#include <bits/stdc++.h>
using namespace std;

struct Sum {
    long long v, x, y;
};
static const long long NONE = -4000000000000000000LL;

// Return {p, q}: the best total a / total b in lowest terms.
pair<long long, long long> bestStretch(int L, const vector<int>& a, const vector<int>& b) {
    int n = a.size();
    long long p = 0, q = 1;
    vector<long long> c(n), sa(n + 1, 0), sb(n + 1, 0), pre(n + 1, 0);
    while (true) {
        for (int i = 0; i < n; i++) {
            c[i] = a[i] * q - b[i] * p;
            sa[i + 1] = sa[i] + a[i];
            sb[i + 1] = sb[i] + b[i];
            pre[i + 1] = pre[i] + c[i];
        }
        Sum best{NONE, 0, 1}, skipped{NONE, 0, 1};
        int low = 0;
        deque<int> window;
        for (int r = 0; r < n; r++) {
            while (!window.empty() && c[window.back()] >= c[r]) window.pop_back();
            window.push_back(r);
            if (window.front() <= r - L) window.pop_front();
            if (r < L - 1) continue;
            if (skipped.v != NONE) skipped = {skipped.v + c[r], skipped.x + a[r], skipped.y + b[r]};
            int start = r - L + 1, k = window.front();
            Sum exact{pre[r + 1] - pre[start] - c[k], sa[r + 1] - sa[start] - a[k], sb[r + 1] - sb[start] - b[k]};
            if (exact.v > skipped.v) skipped = exact;
            if (pre[start] < pre[low]) low = start;
            Sum whole{pre[r + 1] - pre[low], sa[r + 1] - sa[low], sb[r + 1] - sb[low]};
            Sum last{pre[r] - pre[low], sa[r] - sa[low], sb[r] - sb[low]};
            if (r - low >= L - 1 && last.v > skipped.v) skipped = last;
            Sum top = whole.v >= skipped.v ? whole : skipped;
            if (top.v > best.v) best = top;
        }
        if (best.v <= 0) return {p, q};  // viz: round
        long long g = __gcd(best.x, best.y);
        p = best.x / g;
        q = best.y / g;
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, L;
    cin >> n >> L;
    vector<int> a(n), b(n);
    for (int& x : a) cin >> x;
    for (int& x : b) cin >> x;
    auto [p, q] = bestStretch(L, a, b);
    cout << p << ' ' << q << '\n';
    return 0;
}
