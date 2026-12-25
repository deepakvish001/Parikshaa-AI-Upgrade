#include <bits/stdc++.h>
using namespace std;

// Return {length, start} with start from 1, or {-1} when no block works.
vector<int> shortestRun(const vector<int>& s, const vector<int>& r) {
    vector<int> need = r;
    sort(need.begin(), need.end());
    int m = need.size(), n = s.size(), size = 1;
    while (size < m) size *= 2;
    vector<int> low(2 * size, 1000000000), lazy(2 * size, 0);
    for (int j = 0; j < m; j++) low[size + j] = j - m;
    for (int k = size - 1; k > 0; k--) low[k] = min(low[2 * k], low[2 * k + 1]);
    auto add = [&](int count, int value) {
        if (count == 0) return;
        int k = size + count - 1;
        low[k] += value;
        lazy[k] += value;
        while (k > 1) {
            if (k & 1) {
                low[k - 1] += value;
                lazy[k - 1] += value;
            }
            k >>= 1;
            low[k] = min(low[2 * k], low[2 * k + 1]) + lazy[k];
        }
    };
    vector<int> able(n);
    for (int i = 0; i < n; i++) able[i] = upper_bound(need.begin(), need.end(), s[i]) - need.begin();
    vector<int> best = {-1};
    int left = 0;
    for (int right = 0; right < n; right++) {
        add(able[right], 1);
        while (low[1] >= 0) {
            int length = right - left + 1;
            if (best.size() == 1 || length <= best[0]) best = {length, left + 1};
            add(able[left], -1);  // viz: shrink
            left++;
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> s(n), r(m);
    for (int& x : s) cin >> x;
    for (int& x : r) cin >> x;
    vector<int> best = shortestRun(s, r);
    for (size_t i = 0; i < best.size(); i++) cout << (i ? " " : "") << best[i];
    cout << '\n';
    return 0;
}
