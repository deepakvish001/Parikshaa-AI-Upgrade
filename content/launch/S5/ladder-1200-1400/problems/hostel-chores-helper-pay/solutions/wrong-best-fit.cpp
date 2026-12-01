#include <bits/stdc++.h>
using namespace std;

// Gives each helper, weakest first, the chore with the largest need he can still do (the
// "closest fit"), ignoring the pay. A hard chore that pays little can push out an easy one that
// pays a lot.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> r(n), p(n), s(m);
    for (auto& x : r) cin >> x;
    for (auto& x : p) cin >> x;
    for (auto& x : s) cin >> x;
    multiset<pair<int, int>> chores;
    for (int i = 0; i < n; i++) chores.insert({r[i], p[i]});
    sort(s.begin(), s.end());
    long long total = 0;
    for (int strength : s) {
        auto it = chores.upper_bound({strength, INT_MAX});
        if (it == chores.begin()) continue;
        --it;
        total += it->second;
        chores.erase(it);
    }
    cout << total << "\n";
    return 0;
}
