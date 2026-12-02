#include <bits/stdc++.h>
using namespace std;

// Tempting: treat slots as closed, [l, r], so a slot that ends at 5 and one that starts at 5
// "overlap". The statement says [l, r): they do not. Both counts come out too small on chains
// of slots that touch.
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
        auto it = taken.upper_bound(r);   // slots that start at r now count as touching
        if (it != taken.begin() && prev(it)->second >= l) continue;
        taken[l] = r;
        g++;
    }
    sort(slots.begin(), slots.end(), [](const pair<long long, long long> &a, const pair<long long, long long> &b) {
        return a.second < b.second;
    });
    int best = 0;
    long long last = -1;
    for (auto [l, r] : slots) {
        if (l > last) {
            best++;
            last = r;
        }
    }
    cout << g << ' ' << best << '\n' << (g == best ? "YES" : "NO") << '\n';
    return 0;
}
