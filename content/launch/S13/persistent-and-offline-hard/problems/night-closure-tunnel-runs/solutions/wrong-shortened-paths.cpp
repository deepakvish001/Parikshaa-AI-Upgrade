#include <bits/stdc++.h>
using namespace std;

// tunnels[i - 1] = {a, b} of tunnel i. Return the number of safe runs.
long long countRuns(int n, int k, const vector<pair<int, int>>& tunnels) {
    int m = tunnels.size();
    vector<int> up(n + 1), many(n + 1, 1), hung;
    for (int i = 0; i <= n; i++) up[i] = i;
    auto join = [&](int i) {
        int a = tunnels[i - 1].first, b = tunnels[i - 1].second;
        while (up[a] != a) a = up[a] = up[up[a]];
        while (up[b] != b) b = up[b] = up[up[b]];
        if (a == b) return false;
        if (many[a] > many[b]) swap(a, b);
        up[a] = b;
        many[b] += many[a];
        hung.push_back(a);
        return true;
    };
    auto undo = [&](size_t mark) {
        while (hung.size() > mark) {
            int a = hung.back();
            hung.pop_back();
            many[up[a]] -= many[a];
            up[a] = a;
        }
    };
    // front, back: the tunnels that join two groups when they are opened from the first or from the last one on
    vector<char> front(m + 1, 0), back(m + 1, 0);
    for (int i = 1; i <= m; i++) front[i] = join(i);
    if (n - (int)hung.size() > k) return 0;
    undo(0);
    for (int i = m; i >= 1; i--) back[i] = join(i);
    undo(0);
    const int limit = n - k;  // at most k groups means at least this many joins
    long long total = 0;
    // open now: the tunnels before lo and after last; no l in lo..hi has a safe r above last
    function<void(int, int, int)> solve = [&](int lo, int hi, int last) {
        if (lo > hi) return;
        if ((int)hung.size() >= limit) {
            total += (long long)(hi - lo + 1) * (2LL * last - lo - hi + 2) / 2;
            return;
        }
        size_t mark = hung.size();
        int mid = (lo + hi) / 2, r = last;
        for (int i = lo; i < mid; i++) {
            if (front[i]) join(i);
        }
        while ((int)hung.size() < limit) {
            if (back[r]) join(r);
            r--;
        }
        total += r - mid + 1;  // viz: best
        undo(mark);
        for (int i = r + 1; i <= last; i++) {
            if (back[i]) join(i);
        }
        solve(lo, mid - 1, r);
        undo(mark);
        for (int i = lo; i <= mid; i++) {
            if (front[i]) join(i);
        }
        solve(mid + 1, hi, last);
        undo(mark);
    };
    solve(1, m, m);
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<pair<int, int>> tunnels(m);
    for (auto& t : tunnels) cin >> t.first >> t.second;
    cout << countRuns(n, k, tunnels) << '\n';
    return 0;
}
