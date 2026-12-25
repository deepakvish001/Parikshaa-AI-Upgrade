#include <bits/stdc++.h>
using namespace std;

// rules[i] = {type, u, v, d}. Return the earliest minutes, or an empty vector if impossible.
vector<long long> departureTimes(int n, const vector<long long>& ready, const vector<long long>& last, const vector<array<int, 4>>& rules) {
    vector<long long> t = ready;
    for (int round = 0; round <= n; round++) {
        bool changed = false;
        for (const auto& [kind, u, v, d] : rules) {
            int x = kind == 1 ? u - 1 : v - 1, y = kind == 1 ? v - 1 : u - 1;
            long long gap = kind == 1 ? d : -d;
            if (t[x] + gap > t[y]) {
                t[y] = t[x] + gap;  // viz: push
                changed = true;
                if (t[y] > last[y]) return {};
            }
        }
        if (!changed) return t;
    }
    return {};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> ready(n), last(n);
    for (auto& x : ready) cin >> x;
    for (auto& x : last) cin >> x;
    vector<array<int, 4>> rules(m);
    for (auto& r : rules) cin >> r[0] >> r[1] >> r[2] >> r[3];
    vector<long long> t = departureTimes(n, ready, last, rules);
    if (t.empty()) cout << "NO";
    else
        for (int i = 0; i < n; i++) cout << (i ? " " : "") << t[i];
    cout << '\n';
    return 0;
}
