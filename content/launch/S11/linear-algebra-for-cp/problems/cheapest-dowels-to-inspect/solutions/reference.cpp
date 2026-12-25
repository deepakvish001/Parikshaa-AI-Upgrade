#include <bits/stdc++.h>
using namespace std;

typedef bitset<800> Row;

// checks[k][i] is '1' when check k names dowel i. Return {dowels cut, total price}.
pair<int, long long> cheapestInspection(int n, const vector<string>& checks, const vector<int>& cost) {
    vector<Row> basis(n);
    vector<char> have(n, 0);
    auto add = [&](Row v) {
        for (int b = n - 1; b >= 0; b--) {
            if (!v[b]) continue;
            if (!have[b]) {
                have[b] = 1;
                basis[b] = v;
                return true;
            }
            v ^= basis[b];
        }
        return false;
    };
    for (const string& s : checks) {
        Row v;
        for (int i = 0; i < n; i++)
            if (s[i] == '1') v[i] = 1;
        add(v);  // viz: check
    }
    vector<int> order(n);
    for (int i = 0; i < n; i++) order[i] = i;
    sort(order.begin(), order.end(), [&](int a, int b) { return cost[a] < cost[b]; });
    int used = 0;
    long long total = 0;
    for (int i : order) {
        Row v;
        v[i] = 1;
        if (add(v)) {
            used++;
            total += cost[i];
        }
        int now = used;  // viz: cut
        (void)now;
    }
    return {used, total};
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<int> cost(n);
    for (int& c : cost) cin >> c;
    vector<string> checks(m);
    for (auto& s : checks) cin >> s;
    auto [used, total] = cheapestInspection(n, checks, cost);
    cout << used << ' ' << total << '\n';
    return 0;
}
