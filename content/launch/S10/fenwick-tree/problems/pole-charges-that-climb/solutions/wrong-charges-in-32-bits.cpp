#include <bits/stdc++.h>
using namespace std;

// ops[k] is {1, l, r, a, d} or {2, i, 0, 0, 0}. Return the answers of the type 2 messages.
vector<long long> poleCharges(int n, const vector<array<int, 5>>& ops) {
    vector<int> slope(n + 1, 0), base(n + 1, 0);
    vector<long long> out;
    auto add = [&](vector<int>& tree, int at, long long value) {
        for (; at <= n; at += at & -at) tree[at] += value;
    };
    for (const auto& op : ops) {
        if (op[0] == 1) {
            int l = op[1], r = op[2];
            long long a = op[3], d = op[4];
            add(slope, l, d);
            add(slope, r + 1, -d);
            add(base, l, a - d * l);
            add(base, r + 1, d * l - a);  // viz: order
        } else {
            int s = 0, b = 0;
            for (int at = op[1]; at > 0; at -= at & -at) {
                s += slope[at];
                b += base[at];
            }
            out.push_back(s * op[1] + b);  // viz: ask
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<array<int, 5>> ops(q);
    for (auto& op : ops) {
        op.fill(0);
        cin >> op[0] >> op[1];
        if (op[0] == 1) cin >> op[2] >> op[3] >> op[4];
    }
    for (long long x : poleCharges(n, ops)) cout << x << '\n';
    return 0;
}
