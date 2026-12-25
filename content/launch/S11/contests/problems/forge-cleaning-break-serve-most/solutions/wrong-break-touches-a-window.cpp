#include <bits/stdc++.h>
using namespace std;

// Customer i has window l[i]..r[i] and needs p[i] minutes. Return {served, t}.
pair<int, int> bestBreak(int n, int T, int d, const vector<int>& l, const vector<int>& r, const vector<int>& p) {
    int last = T - d;
    vector<int> begins, ends;
    for (int i = 0; i < n; i++) {
        int lo = max(0, r[i] - p[i] - d + 1);
        int hi = min(last, l[i] + p[i] - 1);
        if (lo <= hi) {
            begins.push_back(lo);
            ends.push_back(hi + 1);
        }
    }
    sort(begins.begin(), begins.end());
    sort(ends.begin(), ends.end());
    int m = ends.size();
    vector<int> tries = {0};
    for (int i = 0; i < n; i++) {
        if (l[i] <= last) tries.push_back(l[i]);
        if (r[i] <= last) tries.push_back(r[i]);
    }
    sort(tries.begin(), tries.end());
    int lost = n + 1, when = 0, opened = 0, closed = 0;
    for (int t : tries) {
        while (opened < m && begins[opened] <= t) opened++;
        while (closed < m && ends[closed] <= t) closed++;
        if (opened - closed < lost) {  // viz: check
            lost = opened - closed;
            when = t;
        }
    }
    return {n - lost, when};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, T, d;
    cin >> n >> T >> d;
    vector<int> l(n), r(n), p(n);
    for (int i = 0; i < n; i++) cin >> l[i] >> r[i] >> p[i];
    auto [served, when] = bestBreak(n, T, d, l, r, p);
    cout << served << ' ' << when << '\n';
    return 0;
}
