#include <bits/stdc++.h>
using namespace std;

struct Crane { int l, r, s; };

// bays: {x, q}. Return the minutes, or -1.
long long fastestUnload(vector<pair<int, int>> bays, vector<Crane> cranes) {
    sort(bays.begin(), bays.end());
    sort(cranes.begin(), cranes.end(), [](const Crane& a, const Crane& b) { return a.l < b.l; });
    auto feasible = [&](long long t) {
        priority_queue<pair<int, long long>, vector<pair<int, long long>>, greater<pair<int, long long>>> heap;
        size_t j = 0;
        for (auto [x, q] : bays) {
            while (j < cranes.size() && cranes[j].l <= x) {
                if (t >= cranes[j].s) heap.push({cranes[j].r, t / cranes[j].s});
                j++;
            }
            long long need = q;
            while (need > 0) {
                if (heap.empty()) return false;
                auto [r, cap] = heap.top();
                heap.pop();
                if (r < x) continue;
                long long take = cap < need ? cap : need;
                need -= take;
                if (cap > take) heap.push({r, cap - take});
            }
        }
        return true;
    };
    long long total = 0, slowest = 0;
    for (auto& b : bays) total += b.second;
    for (auto& c : cranes) slowest = max<long long>(slowest, c.s);
    long long low = 1, high = min<long long>(total * slowest, INT_MAX);
    if (!feasible(high)) return -1;
    while (low < high) {
        long long mid = (low + high) / 2;
        bool ok = feasible(mid);  // viz: try
        if (ok) high = mid;
        else low = mid + 1;
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> bays(n);
    for (auto& b : bays) cin >> b.first >> b.second;
    vector<Crane> cranes(m);
    for (auto& c : cranes) cin >> c.l >> c.r >> c.s;
    cout << fastestUnload(bays, cranes) << '\n';
    return 0;
}
