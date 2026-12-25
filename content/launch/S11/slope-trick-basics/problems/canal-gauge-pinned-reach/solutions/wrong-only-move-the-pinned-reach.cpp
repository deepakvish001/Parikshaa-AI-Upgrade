#include <bits/stdc++.h>
using namespace std;

// Adds to out[plan] the cost of the reaches before each pinned one, all levels at most x.
void sweep(const vector<int>& values, const vector<vector<pair<int, int>>>& asks, vector<long long>& out) {
    vector<int> keys = values;
    sort(keys.begin(), keys.end());
    keys.erase(unique(keys.begin(), keys.end()), keys.end());
    int size = keys.size();
    vector<long long> cnt(size + 1, 0), tot(size + 1, 0);
    auto change = [&](int value, int sign) {
        for (int at = size - (lower_bound(keys.begin(), keys.end(), value) - keys.begin()); at <= size; at += at & -at) {
            cnt[at] += sign;
            tot[at] += (long long)sign * value;
        }
    };
    priority_queue<int> heap;
    long long best = 0;
    for (size_t i = 0; i < values.size(); i++) {
        int v = values[i];
        for (auto [plan, x] : asks[i]) {
            long long above = 0, weight = 0;
            for (int at = size - (upper_bound(keys.begin(), keys.end(), x) - keys.begin()); at > 0; at &= at - 1) {
                above += cnt[at];
                weight += tot[at];
            }
            out[plan] += best + weight - above * x;  // viz: read
        }
        heap.push(v);
        change(v, 1);
        int top = heap.top();  // viz: trim
        heap.pop();
        change(top, -1);
        best += top - v;
        if (i + 1 < values.size()) {
            heap.push(v);
            change(v, 1);
        }
    }
}

vector<long long> pinnedCosts(const vector<int>& h, const vector<pair<int, int>>& plans) {
    int n = h.size();
    vector<vector<pair<int, int>>> before(n), after(n);
    vector<long long> out(plans.size(), 0);
    for (size_t j = 0; j < plans.size(); j++) {
        auto [k, x] = plans[j];
        before[k - 1].push_back({(int)j, x});
        after[n - k].push_back({(int)j, -x});
        out[j] = abs(h[k - 1] - x);
    }
    priority_queue<int> all;
    long long base = 0;
    for (int v : h) {
        all.push(v);
        all.push(v);
        base += all.top() - v;
        all.pop();
    }
    for (auto& value : out) value += base;
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> h(n);
    for (int& v : h) cin >> v;
    vector<pair<int, int>> plans(q);
    for (auto& p : plans) cin >> p.first >> p.second;
    for (long long answer : pinnedCosts(h, plans)) cout << answer << '\n';
    return 0;
}
