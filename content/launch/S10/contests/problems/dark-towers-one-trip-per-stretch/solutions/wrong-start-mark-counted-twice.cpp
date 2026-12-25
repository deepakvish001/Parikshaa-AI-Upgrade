#include <bits/stdc++.h>
using namespace std;

// queries[k] = {1, i, 0} or {2, l, r}; towers are numbered from 1.
vector<int> countTrips(const string& lamps, const vector<array<int, 3>>& queries) {
    int n = lamps.size();
    vector<int> dark(n + 2, 0), tree(n + 1, 0), mark(n + 1, 0);
    for (int i = 1; i <= n; i++) dark[i] = lamps[i - 1] - '0';
    auto total = [&](int i) {
        int s = 0;
        for (; i > 0; i &= i - 1) s += tree[i];
        return s;
    };
    auto refresh = [&](int i) {
        if (i > n) return;
        int now = dark[i] && !dark[i - 1];
        if (now == mark[i]) return;
        for (int j = i; j <= n; j += j & -j) tree[j] += now - mark[i];
        mark[i] = now;
    };
    for (int i = 1; i <= n; i++) refresh(i);
    vector<int> out;
    for (auto& query : queries) {
        if (query[0] == 1) {
            int i = query[1];
            dark[i] ^= 1;
            refresh(i);  // viz: flip
            refresh(i + 1);
        } else {
            int l = query[1], r = query[2];
            out.push_back(dark[l] + total(r) - total(l - 1));  // viz: ask
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    string lamps;
    cin >> n >> q >> lamps;
    vector<array<int, 3>> queries(q);
    for (auto& query : queries) {
        query = {0, 0, 0};
        cin >> query[0] >> query[1];
        if (query[0] == 2) cin >> query[2];
    }
    for (int x : countTrips(lamps, queries)) cout << x << '\n';
    return 0;
}
