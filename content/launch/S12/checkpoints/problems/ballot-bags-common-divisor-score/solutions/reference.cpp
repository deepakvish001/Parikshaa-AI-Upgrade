#include <bits/stdc++.h>
using namespace std;

struct Group {
    int g, first, last;
};

// Return the largest total of (gcd of the bag - C) over all bags.
long long bestScore(int n, int L, long long C, const vector<int>& a) {
    vector<vector<long long>> table(1, vector<long long>(n + 1, 0));
    while ((1 << table.size()) <= n + 1) table.push_back(vector<long long>(n + 1, 0));
    vector<Group> groups, fresh;
    for (int i = 0; i < n; i++) {
        int lowest = i - L + 1;
        fresh.clear();
        for (const Group& old : groups) {
            if (old.last < lowest) continue;
            int g = __gcd(old.g, a[i]);
            if (!fresh.empty() && fresh.back().g == g) fresh.back().last = old.last;
            else fresh.push_back({g, max(old.first, lowest), old.last});
        }
        if (!fresh.empty() && fresh.back().g == a[i]) fresh.back().last = i;
        else fresh.push_back({a[i], i, i});
        groups = fresh;
        long long top = LLONG_MIN;
        for (const Group& x : groups) {
            int level = 31 - __builtin_clz(x.last - x.first + 1);
            long long here = max(table[level][x.last], table[level][x.first + (1 << level) - 1]) + x.g - C;  // viz: group
            top = max(top, here);
        }
        int end = i + 1;
        table[0][end] = top;  // viz: best
        for (int level = 1; (1 << level) <= end + 1; level++)
            table[level][end] = max(table[level - 1][end], table[level - 1][end - (1 << (level - 1))]);
    }
    return table[0][n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, L;
    long long C;
    cin >> n >> L >> C;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << bestScore(n, L, C, a) << '\n';
    return 0;
}
