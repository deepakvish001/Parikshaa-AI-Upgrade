#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<long long, long long>> slots(n);
    for (auto &s : slots) cin >> s.first >> s.second;

    // Raju's rule: the shortest slot first (ties: the earlier start), taken if it is still free.
    vector<pair<long long, long long>> order = slots;
    sort(order.begin(), order.end(), [](const pair<long long, long long> &a, const pair<long long, long long> &b) {
        long long la = a.second - a.first, lb = b.second - b.first;
        if (la != lb) return la < lb;
        return a.first < b.first;
    });
    map<long long, long long> taken;   // start -> end of every taken slot; they never overlap
    int g = 0;
    for (auto [l, r] : order) {
        auto it = taken.lower_bound(r);   // the first taken slot that starts at or after r
        if (it != taken.begin() && prev(it)->second > l) {
            continue;   // viz: skip
        }
        taken[l] = r;
        g++;   // viz: take
    }

    // The true maximum: by end time, take every slot that starts at or after the last end.
    sort(slots.begin(), slots.end(), [](const pair<long long, long long> &a, const pair<long long, long long> &b) {
        return a.second < b.second;
    });
    int best = 0;
    long long last = 0;
    for (auto [l, r] : slots) {
        if (l >= last) {
            best++;
            last = r;   // viz: best
        }
    }
    cout << g << ' ' << best << '\n' << (g == best ? "YES" : "NO") << '\n';
    return 0;
}
