#include <bits/stdc++.h>
using namespace std;

vector<int> kthPlan(int n, const vector<pair<int, int>>& tracks, long long k) {
    vector<int> near(n, 0);
    for (auto [a, b] : tracks) {
        near[a - 1] |= 1 << (b - 1);
        near[b - 1] |= 1 << (a - 1);
    }
    k = (int)k;
    int size = 1 << n;
    vector<int> reach(size, 0);
    for (int mask = 1; mask < size; mask++) reach[mask] = reach[mask & (mask - 1)] | near[__builtin_ctz(mask)];
    vector<long long> ways(size, 0);
    ways[size - 1] = 1;
    for (int mask = size - 3; mask > 0; mask -= 2) {
        long long total = 0;
        for (int rest = reach[mask] & ~mask; rest; rest &= rest - 1) total += ways[mask | (rest & -rest)];
        ways[mask] = total;  // viz: ways
    }
    if (k > ways[1]) return {};
    int mask = 1;
    vector<int> plan;
    while (mask != size - 1) {
        int rest = reach[mask] & ~mask;
        while (k > ways[mask | (rest & -rest)]) {
            k -= ways[mask | (rest & -rest)];
            rest &= rest - 1;
        }
        mask |= rest & -rest;  // viz: pick
        plan.push_back(__builtin_ctz(rest) + 1);
    }
    return plan;
}

int main() {
    int n, m;
    long long k;
    cin >> n >> m >> k;
    vector<pair<int, int>> tracks(m);
    for (auto& [a, b] : tracks) cin >> a >> b;
    vector<int> plan = kthPlan(n, tracks, k);
    if (plan.empty()) cout << -1;
    for (int i = 0; i < (int)plan.size(); i++) cout << (i ? " " : "") << plan[i];
    cout << '\n';
    return 0;
}
