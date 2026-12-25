#include <bits/stdc++.h>
using namespace std;

// ops[k] is {1, l, r, x} or {2, l, r, 0}. Return the answers of the type 2 messages.
vector<long long> streetBills(int n, const vector<int>& rate, const vector<array<int, 4>>& ops) {
    vector<long long> cost(n + 1, 0), times(n + 1, 0), less(n + 1, 0), out;
    for (int i = 0; i < n; i++) cost[i + 1] = cost[i] + rate[i];
    auto add = [&](vector<long long>& tree, int at, long long value) {
        for (; at <= n; at += at & -at) tree[at] += value;
    };
    auto bill = [&](int i) {
        long long a = 0, b = 0;
        for (int at = i; at > 0; at -= at & -at) {
            a += times[at];
            b += less[at];
        }
        return a * cost[i] - b;
    };
    for (const auto& op : ops) {
        int l = op[1], r = op[2];
        if (op[0] == 1) {
            int x = op[3];
            add(times, l, x);
            add(times, r + 1, -x);
            add(less, l, x * (int)cost[l - 1]);
            add(less, r + 1, -x * (int)cost[r]);  // viz: order
        } else {
            out.push_back(bill(r) - bill(l - 1));  // viz: ask
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> rate(n);
    for (int& v : rate) cin >> v;
    vector<array<int, 4>> ops(q);
    for (auto& op : ops) {
        op.fill(0);
        cin >> op[0] >> op[1] >> op[2];
        if (op[0] == 1) cin >> op[3];
    }
    for (long long v : streetBills(n, rate, ops)) cout << v << '\n';
    return 0;
}
