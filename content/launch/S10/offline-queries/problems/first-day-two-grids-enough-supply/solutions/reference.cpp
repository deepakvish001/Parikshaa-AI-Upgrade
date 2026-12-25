#include <bits/stdc++.h>
using namespace std;

int findRoot(vector<int>& group, int x) {
    while (group[x] != x) {
        group[x] = group[group[x]];
        x = group[x];
    }
    return x;
}

// supply[i] belongs to substation i + 1. Line of day d joins us[d - 1] and vs[d - 1].
vector<int> firstDays(const vector<int>& supply, const vector<int>& us, const vector<int>& vs, const vector<int>& asksA, const vector<int>& asksB, const vector<long long>& needs) {
    int n = supply.size(), m = us.size(), q = needs.size();
    vector<int> low(q, 0), high(q, m + 1), group(n + 1);
    vector<long long> total(n + 1, 0);
    bool open = true;
    while (open) {
        vector<vector<int>> check(m + 1);
        for (int j = 0; j < q; j++)
            if (low[j] < high[j]) check[(low[j] + high[j]) / 2].push_back(j);
        iota(group.begin(), group.end(), 0);
        for (int i = 1; i <= n; i++) total[i] = supply[i - 1];
        for (int day = 0; day <= m; day++) {
            if (day) {
                int u = findRoot(group, us[day - 1]), v = findRoot(group, vs[day - 1]);
                if (u != v) {
                    group[u] = v;
                    total[v] += total[u];  // viz: join
                }
            }
            for (int j : check[day]) {
                int x = findRoot(group, asksA[j]), y = findRoot(group, asksB[j]);
                long long have = total[x] + (x != y ? total[y] : 0);
                if (have >= needs[j]) {
                    high[j] = day;  // viz: enough
                } else {
                    low[j] = day + 1;  // viz: short
                }
            }
        }
        open = false;
        for (int j = 0; j < q; j++) open = open || low[j] < high[j];
    }
    for (int j = 0; j < q; j++)
        if (low[j] > m) low[j] = -1;
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<int> supply(n), us(m), vs(m), asksA(q), asksB(q);
    vector<long long> needs(q);
    for (int& x : supply) cin >> x;
    for (int i = 0; i < m; i++) cin >> us[i] >> vs[i];
    for (int i = 0; i < q; i++) cin >> asksA[i] >> asksB[i] >> needs[i];
    for (int d : firstDays(supply, us, vs, asksA, asksB, needs)) cout << d << '\n';
    return 0;
}
