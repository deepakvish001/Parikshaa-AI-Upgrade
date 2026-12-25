#include <bits/stdc++.h>
using namespace std;

// queries holds pairs {l, r}, 1-indexed. Return one length for each.
vector<int> mirrorStarts(const string& s, const vector<pair<int, int>>& queries) {
    int n = s.size(), size = 2 * n + 1;
    string t(size, '#');
    for (int i = 0; i < n; i++) t[2 * i + 1] = s[i];
    vector<int> d(size, 0);
    int center = 0, right = 0;
    for (int c = 0; c < size; c++) {
        int r = c < right ? min(right - c, d[2 * center - c]) : 0;
        while (c - r - 1 >= 0 && c + r + 1 < size && t[c - r - 1] == t[c + r + 1]) r++;
        d[c] = r;
        if (c + r > right) { center = c; right = c + r; }
    }
    int base = 1;
    while (base < size) base *= 2;
    vector<int> low(2 * base, INT_MAX);
    for (int c = 1; c < size; c += 2) low[base + c] = c - d[c];
    for (int i = base - 1; i > 0; i--) low[i] = min(low[2 * i], low[2 * i + 1]);
    vector<int> answers;
    for (auto [left, end] : queries) {
        int start = 2 * (left - 1);
        int i = base + left - 1 + end;
        while (low[i] > start) {
            while (!(i & 1)) i >>= 1;
            i--;
        }
        while (i < base) {
            i = 2 * i + 1;
            if (low[i] > start) i--;
        }
        answers.push_back(i - base - start);  // viz: found
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    int q;
    cin >> s >> q;
    vector<pair<int, int>> queries(q);
    for (auto& [l, r] : queries) cin >> l >> r;
    for (int x : mirrorStarts(s, queries)) cout << x << '\n';
    return 0;
}
