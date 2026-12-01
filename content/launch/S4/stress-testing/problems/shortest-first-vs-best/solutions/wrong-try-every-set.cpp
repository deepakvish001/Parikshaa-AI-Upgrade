#include <bits/stdc++.h>
using namespace std;

// Correct but far too slow: Raju's count is done right, but the maximum is found by trying
// every set of slots (take or skip each one, in order of start). The number of sets that can
// be tried grows like 2^n; for 4 * 10^4 slots it never finishes.
vector<pair<long long, long long>> byStart;

int tryAll(int i, long long lastEnd) {
    if (i == (int)byStart.size()) return 0;
    int best = tryAll(i + 1, lastEnd);   // skip slot i
    if (byStart[i].first >= lastEnd) best = max(best, 1 + tryAll(i + 1, byStart[i].second));   // take it
    return best;
}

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
        auto it = taken.lower_bound(r);
        if (it != taken.begin() && prev(it)->second > l) continue;
        taken[l] = r;
        g++;
    }
    byStart = slots;
    sort(byStart.begin(), byStart.end());
    int best = tryAll(0, LLONG_MIN);
    cout << g << ' ' << best << '\n' << (g == best ? "YES" : "NO") << '\n';
    return 0;
}
