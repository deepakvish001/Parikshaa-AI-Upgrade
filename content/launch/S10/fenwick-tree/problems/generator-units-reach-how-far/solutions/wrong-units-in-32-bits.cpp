#include <bits/stdc++.h>
using namespace std;

// ops[k] is {1, i, x} or {2, l, s}. Return the answers of the type 2 messages.
vector<int> farthestHouse(int n, const vector<long long>& need, const vector<array<long long, 3>>& ops) {
    vector<long long> now(n + 1, 0), tree(n + 1, 0);
    vector<int> out;
    for (int i = 1; i <= n; i++) {
        now[i] = need[i - 1];
        tree[i] += now[i];
        int j = i + (i & -i);
        if (j <= n) tree[j] += tree[i];
    }
    int top = 1;
    while (top * 2 <= n) top *= 2;
    for (const auto& op : ops) {
        int a = op[1];
        if (op[0] == 1) {
            long long change = op[2] - now[a];
            now[a] = op[2];
            for (; a <= n; a += a & -a) tree[a] += change;
        } else {
            int units = (int)op[2];
            long long left = units;
            for (int j = a - 1; j > 0; j -= j & -j) left += tree[j];
            int at = 0;
            for (int step = top; step > 0; step /= 2) {
                if (at + step <= n && tree[at + step] <= left) {
                    at += step;
                    left -= tree[at];
                }
            }
            out.push_back(at);  // viz: reach
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> need(n);
    for (auto& x : need) cin >> x;
    vector<array<long long, 3>> ops(q);
    for (auto& op : ops) cin >> op[0] >> op[1] >> op[2];
    for (int x : farthestHouse(n, need, ops)) cout << x << '\n';
    return 0;
}
