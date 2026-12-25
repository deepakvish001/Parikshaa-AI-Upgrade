#include <bits/stdc++.h>
using namespace std;

struct Op {
    int type, a, b;
};

// reading[0..n-1] are the meters of houses 1..n. Return the sums asked by type 3.
vector<long long> wheelTotals(int n, const vector<int>& reading, const vector<Op>& ops) {
    vector<int> value(n + 1, 0);
    vector<long long> tree(n + 1, 0);
    set<int> live;
    auto put = [&](int i, int x) {
        int delta = x - value[i];
        value[i] = x;
        if (x) live.insert(i);
        else live.erase(i);
        for (int j = i; j <= n; j += j & -j) tree[j] += delta;
    };
    auto prefix = [&](int i) {
        long long total = 0;
        for (; i; i &= i - 1) total += tree[i];
        return total;
    };
    for (int i = 1; i <= n; i++) put(i, reading[i - 1]);
    vector<long long> out;
    for (const Op& op : ops) {
        if (op.type == 1) {
            auto it = live.lower_bound(op.a);
            while (it != live.end() && *it <= op.b) {
                int i = *it, p = 1;
                ++it;
                while (p <= value[i] / 10) p *= 10;
                put(i, value[i] % p);  // viz: drop
            }
        } else if (op.type == 2) {
            put(op.a, op.b);
        } else {
            out.push_back(prefix(op.b) - prefix(op.a - 1));  // viz: ask
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> reading(n);
    for (int& x : reading) cin >> x;
    vector<Op> ops(q);
    for (auto& op : ops) cin >> op.type >> op.a >> op.b;
    for (long long x : wheelTotals(n, reading, ops)) cout << x << ' ';
    cout << '\n';
    return 0;
}
