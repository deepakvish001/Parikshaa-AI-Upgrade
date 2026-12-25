#include <bits/stdc++.h>
using namespace std;

// log[i] is the house of entry i + 1. ls[j], rs[j] are 1-based.
vector<long long> totalSpan(const vector<int>& log, const vector<int>& ls, const vector<int>& rs) {
    int n = log.size(), q = ls.size();
    vector<long long> tree(n + 1, 0), answer(q, 0);
    auto total = [&](int i) {
        long long s = 0;
        for (; i > 0; i -= i & -i) s += tree[i];
        return s;
    };
    vector<vector<int>> ending(n + 1);
    for (int j = 0; j < q; j++) ending[rs[j]].push_back(j);
    unordered_map<int, int> last;
    for (int r = 1; r <= n; r++) {
        int p = last[log[r - 1]];  // viz: entry
        last[log[r - 1]] = r;
        if (p) {
            int gap = r - p;  // viz: gap
            for (int i = p; i <= n; i += i & -i) tree[i] += gap;
        }
        for (int j : ending[r]) answer[j] = total(r) - total(ls[j] - 1);  // viz: ask
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> log(n), ls(q), rs(q);
    for (int& x : log) cin >> x;
    for (int i = 0; i < q; i++) cin >> ls[i] >> rs[i];
    for (long long x : totalSpan(log, ls, rs)) cout << x << '\n';
    return 0;
}
