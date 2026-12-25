#include <bits/stdc++.h>
using namespace std;

// h[0..n-1] are the readings; question k covers days l[k]..r[k], counted from 1. Return q lengths.
vector<int> steadyStretch(int n, int d, const vector<int>& h, int q, const vector<int>& l, const vector<int>& r) {
    vector<int> far(n), high(n), low(n), answer(q);
    int hh = 0, ht = 0, lh = 0, lt = 0, end = 0;
    for (int i = 0; i < n; i++) {
        while (end < n) {
            int v = h[end];
            int top = hh < ht ? std::max(h[high[hh]], v) : v;
            int bottom = lh < lt ? std::min(h[low[lh]], v) : v;
            if (top - bottom > d) break;
            while (hh < ht && h[high[ht - 1]] <= v) ht--;
            high[ht++] = end;
            while (lh < lt && h[low[lt - 1]] >= v) lt--;
            low[lt++] = end;
            end++;
        }
        far[i] = end - 1;  // viz: reach
        if (high[hh] == i) hh++;
        if (low[lh] == i) lh++;
    }
    vector<vector<int>> table(1, vector<int>(n));
    for (int i = 0; i < n; i++) table[0][i] = far[i] - i + 1;
    for (int w = 1; 2 * w <= n; w *= 2) {
        vector<int> row(n - 2 * w + 1);
        for (int i = 0; i + 2 * w <= n; i++) row[i] = std::max(table.back()[i], table.back()[i + w]);
        table.push_back(row);
    }
    for (int k = 0; k < q; k++) {
        int a = l[k] - 1, b = r[k] - 1;
        int p = lower_bound(far.begin() + a, far.begin() + b, b) - far.begin();
        int best = p > a ? 1 : b - a + 1;
        if (p > a) {
            int j = __lg(p - a);
            best = std::max({best, table[j][a], table[j][p - (1 << j)]});
        }
        answer[k] = best;  // viz: ask
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q, d;
    cin >> n >> q >> d;
    vector<int> h(n), l(q), r(q);
    for (int& v : h) cin >> v;
    for (int i = 0; i < q; i++) cin >> l[i] >> r[i];
    for (int v : steadyStretch(n, d, h, q, l, r)) cout << v << '\n';
    return 0;
}
