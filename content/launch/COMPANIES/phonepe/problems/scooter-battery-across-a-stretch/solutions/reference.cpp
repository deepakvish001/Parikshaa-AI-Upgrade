#include <bits/stdc++.h>
using namespace std;

struct Step {
    long long add, low, high;
};
Step join(const Step& a, const Step& b) {
    return {a.add + b.add, std::min(b.high, std::max(b.low, a.low + b.add)),
            std::min(b.high, std::max(b.low, a.high + b.add))};
}
// events[j] = {1, i, x, 0} or {2, l, r, s}
vector<long long> batteryLevels(const vector<long long>& v, long long cap, const vector<array<long long, 4>>& events) {
    int size = 1;
    while (size < (int)v.size()) size *= 2;
    vector<Step> tree(2 * size, Step{0, 0, cap});
    for (size_t i = 0; i < v.size(); i++) tree[size + i].add = v[i];
    for (int node = size - 1; node > 0; node--) tree[node] = join(tree[2 * node], tree[2 * node + 1]);
    vector<long long> levels;
    for (const auto& e : events) {
        if (e[0] == 1) {
            int node = size + (int)e[1] - 1;
            tree[node].add = e[2];  // viz: change
            for (node /= 2; node > 0; node /= 2) tree[node] = join(tree[2 * node], tree[2 * node + 1]);
        } else {
            Step first{0, 0, cap}, last{0, 0, cap};
            for (int left = size + (int)e[1] - 1, right = size + (int)e[2]; left < right; left /= 2, right /= 2) {
                if (left & 1) first = join(first, tree[left++]);
                if (right & 1) last = join(tree[--right], last);
            }
            Step all = join(first, last);
            levels.push_back(std::min(all.high, std::max(all.low, e[3] + all.add)));  // viz: ride
        }
    }
    return levels;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    long long cap;
    cin >> n >> q >> cap;
    vector<long long> v(n);
    for (auto& x : v) cin >> x;
    vector<array<long long, 4>> events(q);
    for (auto& e : events) {
        e = {0, 0, 0, 0};
        cin >> e[0] >> e[1] >> e[2];
        if (e[0] == 2) cin >> e[3];
    }
    for (long long level : batteryLevels(v, cap, events)) cout << level << '\n';
    return 0;
}
