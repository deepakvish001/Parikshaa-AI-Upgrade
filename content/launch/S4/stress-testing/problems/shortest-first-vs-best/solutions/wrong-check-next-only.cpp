#include <bits/stdc++.h>
using namespace std;

// Tempting: to see if [l, r) is free, look only at the first taken slot that starts at or after
// l. It misses a taken slot that starts BEFORE l and is still running at l, so shortest-first
// takes slots that overlap and its count comes out too big.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<long long, long long>> slots(n);
    for (auto &s : slots) cin >> s.first >> s.second;
    vector<pair<long long, long long>> order = slots;
    sort(order.begin(), order.end(), [](const pair<long long, long long> &a, const pair<long long, long long> &b) {
        long long la = a.second - a.first, lb = b.second - b.first;
        if (la != lb) return la < lb;
        return a.first < b.first;
    });
    map<long long, long long> taken;
    int g = 0;
    for (auto [l, r] : order) {
        auto it = taken.lower_bound(l);
        if (it != taken.end() && it->first < r) continue;
        taken[l] = r;
        g++;
    }
    sort(slots.begin(), slots.end(), [](const pair<long long, long long> &a, const pair<long long, long long> &b) {
        return a.second < b.second;
    });
    int best = 0;
    long long last = 0;
    for (auto [l, r] : slots) {
        if (l >= last) {
            best++;
            last = r;
        }
    }
    cout << g << ' ' << best << '\n' << (g == best ? "YES" : "NO") << '\n';
    return 0;
}
