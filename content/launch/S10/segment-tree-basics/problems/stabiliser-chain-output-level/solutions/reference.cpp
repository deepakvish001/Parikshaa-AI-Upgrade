#include <bits/stdc++.h>
using namespace std;

// events: {type, i or l, x or r, y or v}. Return the answers of type 2.
vector<long long> outputLevels(const vector<int>& shift, const vector<int>& base, const vector<array<int, 4>>& events) {
    int n = shift.size(), size = 1;
    while (size < n) size *= 2;
    vector<long long> add(2 * size, 0), low(2 * size, -1000000000000000000LL);
    for (int i = 0; i < n; i++) {
        add[size + i] = shift[i];
        low[size + i] = base[i];
    }
    auto pull = [&](int v) {
        int f = 2 * v, g = f + 1;
        add[v] = add[f] + add[g];
        low[v] = max(low[f] + add[g], low[g]);
    };
    for (int v = size - 1; v > 0; v--) pull(v);
    vector<long long> answers;
    for (const auto& e : events) {
        if (e[0] == 1) {
            int v = size + e[1] - 1;
            add[v] = e[2];
            low[v] = e[3];
            for (v /= 2; v > 0; v /= 2) pull(v);  // viz: pull
            continue;
        }
        vector<int> left, right;
        for (int lo = size + e[1] - 1, hi = size + e[2]; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) left.push_back(lo++);
            if (hi & 1) right.push_back(--hi);
        }
        left.insert(left.end(), right.rbegin(), right.rend());
        long long level = e[3];
        for (int v : left) {
            level = max(level + add[v], low[v]);  // viz: apply
        }
        answers.push_back(level);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> shift(n), base(n);
    for (int& v : shift) cin >> v;
    for (int& v : base) cin >> v;
    vector<array<int, 4>> events(q);
    for (auto& e : events) cin >> e[0] >> e[1] >> e[2] >> e[3];
    for (long long a : outputLevels(shift, base, events)) cout << a << '\n';
    return 0;
}
