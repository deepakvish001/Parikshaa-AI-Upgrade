#include <bits/stdc++.h>
using namespace std;

// events[k] is {1, x, w} or {2, a, b}. Return {point, cost} for the events of type 2.
vector<pair<int, long long>> dropBoxes(const vector<array<int, 3>>& events) {
    int room = events.size() * 31 + 2, used = 1;
    vector<int> L(room, 0), R(room, 0);
    vector<long long> num(room, 0), dist(room, 0);
    const int HI = 1000000000;
    vector<pair<int, long long>> out;
    for (auto& e : events) {
        if (e[0] == 1) {
            int v = 1, lo = 0, hi = HI, x = e[1];
            long long w = e[2];
            while (true) {
                num[v] += w;
                dist[v] += w * x;
                if (lo == hi) break;
                int mid = lo + (hi - lo) / 2;
                if (x <= mid) {
                    if (!L[v]) L[v] = ++used;
                    v = L[v];
                    hi = mid;
                } else {
                    if (!R[v]) R[v] = ++used;
                    v = R[v];
                    lo = mid + 1;
                }
            }
            continue;  // viz: move
        }
        int a = e[1], b = e[2], p = a;
        long long total = num[1], whole = dist[1];
        if (total) {
            long long need = (total + 1) / 2;
            int v = 1, lo = 0, hi = HI;
            while (lo < hi) {
                int mid = lo + (hi - lo) / 2;
                if (num[L[v]] >= need) {
                    v = L[v];
                    hi = mid;
                } else {
                    need -= num[L[v]];
                    v = R[v];
                    lo = mid + 1;
                }
            }
            p = min(max(lo, a), b);
        }
        long long left = 0, leftSum = 0;
        for (int v = 1, lo = 0, hi = HI; v;) {
            if (p >= hi) {
                left += num[v];
                leftSum += dist[v];
                break;
            }
            int mid = lo + (hi - lo) / 2;
            if (p > mid) {
                left += num[L[v]];
                leftSum += dist[L[v]];
                v = R[v];
                lo = mid + 1;
            } else {
                v = L[v];
                hi = mid;
            }
        }
        long long cost = p * left - leftSum + (whole - leftSum) - p * (total - left);
        out.push_back({p, (int)cost});  // viz: ask
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<array<int, 3>> events(q);
    for (auto& e : events) cin >> e[0] >> e[1] >> e[2];
    for (auto& [p, cost] : dropBoxes(events)) cout << p << ' ' << cost << '\n';
    return 0;
}
