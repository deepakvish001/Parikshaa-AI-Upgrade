#include <bits/stdc++.h>
using namespace std;

int happiestSeating(const vector<vector<int>>& like, int s) {
    int n = like.size(), size = 1 << n;
    vector<int> score(size, 0), best(size, 0);
    for (int mask = 1; mask < size; mask++) {
        int low = __builtin_ctz(mask), rest = mask & (mask - 1);
        score[mask] = score[rest];
        for (int j = low + 1; j < n; j++)
            if (rest >> j & 1) score[mask] += like[low][j];
    }
    for (int mask = 1; mask < size; mask++) {
        int first = mask & -mask, others = mask ^ first;
        int top = INT_MIN;
        for (int sub = others;; sub = (sub - 1) & others) {
            int table = sub | first;
            if (__builtin_popcount(table) <= s + 1) top = max(top, score[table] + best[mask ^ table]);
            if (sub == 0) break;
        }
        best[mask] = top;  // viz: set
    }
    return best[size - 1];
}

int main() {
    int n, s;
    cin >> n >> s;
    vector<vector<int>> like(n, vector<int>(n));
    for (auto& row : like) for (int& x : row) cin >> x;
    cout << happiestSeating(like, s) << '\n';
    return 0;
}
