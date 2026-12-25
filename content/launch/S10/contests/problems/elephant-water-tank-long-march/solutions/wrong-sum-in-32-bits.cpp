#include <bits/stdc++.h>
using namespace std;

struct Block {
    long long s, c, need;
};
const long long NEVER = 1000000000000000000LL;
// ops[j] = {kind, i, v}. Return the answers of the operations of kind 2.
vector<int> longMarch(long long cap, const vector<int>& a, const vector<array<int, 3>>& ops) {
    int n = a.size(), size = 1;
    while (size < n) size *= 2;
    vector<Block> t(2 * size, {0, cap, 0});
    auto leaf = [&](int i, long long v) {
        t[size + i] = {v, min(cap, cap + v), cap + v >= 0 ? max(0LL, -v) : NEVER};
    };
    auto pull = [&](int k) {
        const Block &x = t[2 * k], &y = t[2 * k + 1];
        long long s = (int)(x.s + y.s);
        long long c = min(x.c + y.s, y.c);
        long long need = x.c < y.need ? NEVER : max(x.need, y.need - x.s);
        t[k] = {s, c, need};
    };
    for (int i = 0; i < n; i++) leaf(i, a[i]);
    for (int k = size - 1; k > 0; k--) pull(k);
    vector<int> out;
    for (auto [kind, i, v] : ops) {
        if (kind == 1) {
            leaf(i - 1, v);
            for (int k = (size + i - 1) / 2; k > 0; k /= 2) pull(k);
            continue;
        }
        long long water = v;
        int k = size + i - 1, answer = -1;
        while (true) {
            if (water >= t[k].need) {
                water = min(water + t[k].s, t[k].c);
                while (k & 1) k /= 2;
                if (k == 0) break;
                k++;
                continue;
            }
            while (k < size) {
                k *= 2;
                if (water >= t[k].need) {
                    water = min(water + t[k].s, t[k].c);
                    k++;
                }
            }
            answer = k - size + 1;
            break;
        }
        if (answer > n) answer = -1;
        out.push_back(answer);  // viz: march
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    long long cap;
    cin >> n >> q >> cap;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    vector<array<int, 3>> ops(q);
    for (auto& op : ops) cin >> op[0] >> op[1] >> op[2];
    for (int x : longMarch(cap, a, ops)) cout << x << '\n';
    return 0;
}
