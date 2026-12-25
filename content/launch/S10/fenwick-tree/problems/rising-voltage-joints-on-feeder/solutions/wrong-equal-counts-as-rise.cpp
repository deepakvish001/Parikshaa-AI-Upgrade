#include <bits/stdc++.h>
using namespace std;

// ops[k] is {1, i, x} or {2, l, r}. Return the answers of the type 2 messages.
vector<int> risingJoints(int n, const vector<int>& volt, const vector<array<int, 3>>& ops) {
    vector<int> v(n + 1, 0), tree(n + 1, 0), flag(n + 1, 0), out;
    for (int i = 1; i <= n; i++) v[i] = volt[i - 1];
    auto refresh = [&](int j) {
        if (j < 1 || j >= n) return;
        int now = v[j + 1] >= v[j] ? 1 : 0;
        int change = now - flag[j];
        flag[j] = now;
        for (; change != 0 && j <= n; j += j & -j) tree[j] += change;
    };
    auto upto = [&](int j) {
        int s = 0;
        for (; j > 0; j -= j & -j) s += tree[j];
        return s;
    };
    for (int j = 1; j < n; j++) refresh(j);
    for (const auto& op : ops) {
        int t = op[0], a = op[1], b = op[2];
        if (t == 1) {
            v[a] = b;
            refresh(a - 1);
            refresh(a);
        } else {
            out.push_back(upto(b - 1) - upto(a - 1));  // viz: ask
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> volt(n);
    for (int& x : volt) cin >> x;
    vector<array<int, 3>> ops(q);
    for (auto& op : ops) cin >> op[0] >> op[1] >> op[2];
    for (int x : risingJoints(n, volt, ops)) cout << x << '\n';
    return 0;
}
