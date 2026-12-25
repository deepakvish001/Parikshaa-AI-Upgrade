#include <bits/stdc++.h>
using namespace std;

// Return the number of pairs l < r with h[l] + h[r] >= the largest height in h[l..r].
long long wirePairs(const vector<int>& h) {
    int n = h.size();
    vector<vector<int>> sortedBlocks(1, h);
    for (int width = 1; width < n; width *= 2) {
        vector<int> row = sortedBlocks.back();
        for (int s = 0; s + width < n; s += 2 * width)
            inplace_merge(row.begin() + s, row.begin() + s + width, row.begin() + std::min(n, s + 2 * width));
        sortedBlocks.push_back(row);
    }
    auto atLeast = [&](int lo, int hi, int need) {
        int found = 0;
        while (lo < hi) {
            int k = __lg(hi - lo);
            if (lo) k = std::min(k, __builtin_ctz(lo));
            auto begin = sortedBlocks[k].begin() + lo, end = begin + (1 << k);
            found += end - lower_bound(begin, end, need);
            lo += 1 << k;
        }
        return found;
    };
    vector<int> before(n, -1), after(n, n), stack;
    for (int i = 0; i < n; i++) {
        while (!stack.empty() && h[stack.back()] < h[i]) {
            after[stack.back()] = i;
            stack.pop_back();
        }
        for (int j = stack.size() - 1; j >= 0; j--)
            if (h[stack[j]] > h[i]) {
                before[i] = stack[j];
                break;
            }
        stack.push_back(i);
    }
    long long total = 0;
    for (int m = 0; m < n; m++) {
        int a = before[m], b = after[m];
        int left = m - a - 1, right = b - m - 1;
        total += left + right;
        if (left <= right) {
            for (int l = a + 1; l < m; l++) total += atLeast(m + 1, b, h[m] - h[l]);
        } else {
            for (int r = m + 1; r < b; r++) total += atLeast(a + 1, m, h[m] - h[r]);
        }  // viz: peak
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> h(n);
    for (int& x : h) cin >> x;
    cout << wirePairs(h) << '\n';
    return 0;
}
