#include <bits/stdc++.h>
using namespace std;

const long long NONE = 1000000000000000000LL;

struct Lines {
    vector<int> points;
    vector<long long> slope, base;
    void build() {
        slope.assign(4 * points.size(), 0);
        base.assign(4 * points.size(), NONE);
    }
    void add(long long s, long long b) {
        int node = 1, left = 0, right = (int)points.size() - 1;
        while (true) {
            if (base[node] == NONE) { slope[node] = s; base[node] = b; return; }
            if (node == 1) {
                if (s * points[0] + b < slope[1] * points[0] + base[1]) slope[1] = s, base[1] = b;
                return;
            }
            int mid = (left + right) / 2;
            if (s * points[mid] + b < slope[node] * points[mid] + base[node]) {
                std::swap(s, slope[node]);
                std::swap(b, base[node]);
            }
            if (left == right) return;
            if (s * points[left] + b < slope[node] * points[left] + base[node]) node = 2 * node, right = mid;
            else node = 2 * node + 1, left = mid + 1;
        }
    }
    long long lowest(int x) const {
        int where = lower_bound(points.begin(), points.end(), x) - points.begin();
        int node = 1, left = 0, right = (int)points.size() - 1;
        long long best = NONE;
        while (base[node] != NONE) {
            best = std::min(best, slope[node] * x + base[node]);
            if (left == right) break;
            int mid = (left + right) / 2;
            if (where <= mid) node = 2 * node, right = mid;
            else node = 2 * node + 1, left = mid + 1;
        }
        return best;
    }
};

// all arrays are 0-indexed, island 1 first. Return the smallest total cost.
long long cheapestCargo(int n, const vector<int>& x, const vector<int>& h, const vector<int>& r, const vector<int>& f) {
    vector<int> heights = h;
    sort(heights.begin(), heights.end());
    heights.erase(unique(heights.begin(), heights.end()), heights.end());
    int m = heights.size();
    vector<int> rank(n);
    for (int i = 0; i < n; i++) rank[i] = lower_bound(heights.begin(), heights.end(), h[i]) - heights.begin() + 1;
    vector<Lines> cleanTree(m + 1), usedTree(m + 1);
    Lines anywhere;
    for (int i = 1; i < n; i++) {
        for (int at = rank[i]; at; at &= at - 1) cleanTree[at].points.push_back(x[i]), usedTree[at].points.push_back(x[i]);
        anywhere.points.push_back(x[i]);
    }
    for (int at = 1; at <= m; at++) cleanTree[at].build(), usedTree[at].build();
    anywhere.build();
    long long clean = 0, used = NONE;
    for (int i = 0; i < n; i++) {
        if (i) {
            clean = used = NONE;
            for (int at = rank[i]; at; at &= at - 1) {
                clean = std::min(clean, cleanTree[at].lowest(x[i]));
                used = std::min(used, usedTree[at].lowest(x[i]));
            }
            used = std::min(used, anywhere.lowest(x[i])) + f[i];  // viz: used
            clean = clean < NONE ? clean + f[i] : NONE;  // viz: clean
        }
        if (i == n - 1) break;
        for (int at = rank[i]; at <= m; at += at & -at) {
            if (cleanTree[at].points.empty()) continue;
            if (clean < NONE) cleanTree[at].add(r[i], clean - (long long)r[i] * x[i]);
            if (used < NONE) usedTree[at].add(r[i], used - (long long)r[i] * x[i]);
        }
        if (clean < NONE) anywhere.add(r[i], clean - (long long)r[i] * x[i]);
    }
    return std::min(clean, used);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> x(n), h(n), r(n), f(n);
    for (auto* row : {&x, &h, &r, &f})
        for (int& v : *row) cin >> v;
    cout << cheapestCargo(n, x, h, r, f) << '\n';
    return 0;
}
