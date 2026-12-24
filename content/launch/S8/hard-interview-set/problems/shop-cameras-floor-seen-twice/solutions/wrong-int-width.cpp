#include <bits/stdc++.h>
using namespace std;

struct Cover {
    vector<int> ys, have;
    vector<long long> one, two;

    void change(int node, int lo, int hi, int a, int b, int v) {
        if (a <= lo && hi <= b) {
            have[node] += v;
        } else {
            int mid = (lo + hi) / 2;
            if (a < mid) change(2 * node, lo, mid, a, b, v);
            if (b > mid) change(2 * node + 1, mid, hi, a, b, v);
        }
        long long full = ys[hi] - ys[lo];
        bool leaf = hi - lo == 1;
        int left = 2 * node;
        if (have[node] >= 2) {
            one[node] = two[node] = full;
        } else if (have[node] == 1) {
            one[node] = full;
            two[node] = leaf ? 0 : one[left] + one[left + 1];
        } else {
            one[node] = leaf ? 0 : one[left] + one[left + 1];
            two[node] = leaf ? 0 : two[left] + two[left + 1];
        }
    }
};

long long seenTwice(const vector<array<int, 4>>& cameras) {
    Cover t;
    for (auto& r : cameras) {
        t.ys.push_back(r[1]);
        t.ys.push_back(r[3]);
    }
    sort(t.ys.begin(), t.ys.end());
    t.ys.erase(unique(t.ys.begin(), t.ys.end()), t.ys.end());
    vector<array<int, 4>> events;
    for (auto& r : cameras) {
        int a = lower_bound(t.ys.begin(), t.ys.end(), r[1]) - t.ys.begin();
        int b = lower_bound(t.ys.begin(), t.ys.end(), r[3]) - t.ys.begin();
        events.push_back({r[0], a, b, 1});
        events.push_back({r[2], a, b, -1});
    }
    sort(events.begin(), events.end());
    int size = 4 * t.ys.size();
    t.have.assign(size, 0);
    t.one.assign(size, 0);
    t.two.assign(size, 0);
    long long area = 0;
    int prev = events[0][0];
    for (auto [x, a, b, v] : events) {
        area += (int)t.two[1] * (x - prev);
        prev = x;
        t.change(1, 0, t.ys.size() - 1, a, b, v);  // viz: edge
    }
    return area;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<array<int, 4>> cameras(n);
    for (auto& r : cameras) cin >> r[0] >> r[1] >> r[2] >> r[3];
    cout << seenTwice(cameras) << '\n';
    return 0;
}
