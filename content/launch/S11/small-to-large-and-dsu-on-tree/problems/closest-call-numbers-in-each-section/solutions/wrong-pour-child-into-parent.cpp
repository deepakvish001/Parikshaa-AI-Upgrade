#include <bits/stdc++.h>
using namespace std;

// parent[i] and num[i] are for sections 1..n (index 0 unused). Return {d, k} for each of 1..n.
vector<pair<int, int>> closestPairs(int n, const vector<int>& parent, const vector<int>& num) {
    vector<set<int>> bag(n + 1);
    vector<int> gap(n + 1, INT_MAX), times(n + 1, 0);
    vector<pair<int, int>> answer(n, {0, 0});
    auto pour = [&](int v, int x) {
        auto after = bag[v].lower_bound(x);
        auto look = [&](int g) {
            if (g < gap[v]) {
                gap[v] = g;
                times[v] = 1;  // viz: closer
            } else if (g == gap[v]) {
                times[v]++;  // viz: again
            }
        };
        if (after != bag[v].end()) look(*after - x);
        if (after != bag[v].begin()) look(x - *prev(after));
        bag[v].insert(after, x);  // viz: pour
    };
    for (int v = n; v >= 1; v--) {
        pour(v, num[v]);
        if (times[v]) answer[v - 1] = {gap[v], times[v]};
        if (v == 1) break;
        int p = parent[v];
        if (bag[v].size() > bag[p].size() + n) {
            swap(bag[v], bag[p]);
            swap(gap[v], gap[p]);
            swap(times[v], times[p]);
        }
        for (int x : bag[v]) pour(p, x);
        set<int>().swap(bag[v]);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> parent(n + 1, 0), num(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int i = 1; i <= n; i++) cin >> num[i];
    for (auto& [d, k] : closestPairs(n, parent, num)) cout << d << ' ' << k << '\n';
    return 0;
}
