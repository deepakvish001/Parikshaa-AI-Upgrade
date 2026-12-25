#include <bits/stdc++.h>
using namespace std;

struct Fenwick {
    vector<int> t;
    Fenwick(int n) : t(n + 1, 0) {}
    void add(int i, int v) {
        for (; i < (int)t.size(); i += i & -i) t[i] += v;
    }
    int total(int i) const {
        int s = 0;
        for (; i > 0; i -= i & -i) s += t[i];
        return s;
    }
};

// log[i] is the house of entry i + 1. ls[j], rs[j] are 1-based.
vector<int> repeatHouses(const vector<int>& log, int k, const vector<int>& ls, const vector<int>& rs) {
    int n = log.size(), q = ls.size();
    Fenwick tree(n);
    vector<vector<int>> ending(n + 1);
    for (int j = 0; j < q; j++) ending[rs[j]].push_back(j);
    unordered_map<int, vector<int>> where;
    vector<int> answer(q, 0);
    for (int r = 1; r <= n; r++) {
        vector<int>& spots = where[log[r - 1]];
        spots.push_back(r);  // viz: entry
        int m = spots.size();
        if (m >= k) tree.add(spots[m - k], 1);  // viz: mark
        if (m > k) tree.add(spots[m - k - 1], -1);
        for (int j : ending[r]) answer[j] = tree.total(r) - tree.total(ls[j] - 1);  // viz: ask
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q, k;
    cin >> n >> q >> k;
    vector<int> log(n), ls(q), rs(q);
    for (int& x : log) cin >> x;
    for (int i = 0; i < q; i++) cin >> ls[i] >> rs[i];
    for (int x : repeatHouses(log, k, ls, rs)) cout << x << '\n';
    return 0;
}
