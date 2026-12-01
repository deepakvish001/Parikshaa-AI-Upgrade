#include <bits/stdc++.h>
using namespace std;

// Sweep over the x positions where a roof starts or ends. Roofs that have started wait in a max-heap
// by height; a roof that has ended is thrown away only when it reaches the top (lazy deletion). The
// outline height at x is the top's height, or 0 if no roof is left.
struct Tent {
    long long l, r, h;
};

vector<pair<long long, long long>> roofOutline(vector<Tent> tents) {
    vector<long long> xs;
    for (auto& t : tents) {
        xs.push_back(t.l);
        xs.push_back(t.r);
    }
    sort(xs.begin(), xs.end());
    xs.erase(unique(xs.begin(), xs.end()), xs.end());
    sort(tents.begin(), tents.end(), [](const Tent& a, const Tent& b) { return a.l < b.l; });
    priority_queue<pair<long long, long long>> heap;  // (height, end): the tallest on top
    size_t k = 0;
    vector<pair<long long, long long>> out;
    long long prev = 0;
    for (long long x : xs) {
        while (k < tents.size() && tents[k].l <= x) {
            heap.push({tents[k].h, tents[k].r});
            k++;
        }
        while (!heap.empty() && heap.top().second <= x) {
            heap.pop();  // viz: drop
        }
        long long cur = heap.empty() ? 0 : heap.top().first;
        if (cur != prev) {
            out.push_back({x, cur});  // viz: point
            prev = cur;
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<Tent> tents(n);
    for (auto& t : tents) cin >> t.l >> t.r >> t.h;
    vector<pair<long long, long long>> out = roofOutline(tents);
    string s = to_string(out.size()) + "\n";
    for (auto& p : out) s += to_string(p.first) + " " + to_string(p.second) + "\n";
    cout << s;
    return 0;
}
