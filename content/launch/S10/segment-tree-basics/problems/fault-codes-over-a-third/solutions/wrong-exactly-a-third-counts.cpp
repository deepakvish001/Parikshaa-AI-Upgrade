#include <bits/stdc++.h>
using namespace std;

struct Summary {
    int a = 0, x = 0, b = 0, y = 0;
    void take(int c, int k) {
        if (k == 0) return;
        if (x && c == a) x += k;
        else if (y && c == b) y += k;
        else if (!x) a = c, x = k;
        else if (!y) b = c, y = k;
        else {
            int d = min({x, y, k});
            x -= d, y -= d, k -= d;
            if (k) {
                if (!x) a = c, x = k;
                else b = c, y = k;
            }
        }
    }
};

Summary join(Summary left, const Summary& right) {
    left.take(right.a, right.x);
    left.take(right.b, right.y);
    return left;
}

// events[j] = {1, i, x} meter i shows x, {2, l, r} question. One sorted list per question.
vector<vector<int>> commonCodes(const vector<int>& code, const vector<array<int, 3>>& events) {
    int n = code.size();
    long long wide = n + 1;
    vector<int> now(code);
    vector<long long> keys;
    for (int i = 0; i < n; i++) keys.push_back(code[i] * wide + i + 1);
    for (const auto& e : events)
        if (e[0] == 1) keys.push_back(e[2] * wide + e[1]);
    sort(keys.begin(), keys.end());
    keys.erase(unique(keys.begin(), keys.end()), keys.end());
    int m = keys.size();
    vector<int> fen(m + 1, 0);
    auto change = [&](long long key, int d) {
        for (int i = lower_bound(keys.begin(), keys.end(), key) - keys.begin() + 1; i <= m; i += i & -i) fen[i] += d;
    };
    auto upto = [&](int i) {
        int total = 0;
        for (; i > 0; i &= i - 1) total += fen[i];
        return total;
    };
    int size = 1;
    while (size < n) size *= 2;
    vector<Summary> tree(2 * size);
    for (int i = 0; i < n; i++) {
        tree[size + i] = {code[i], 1, 0, 0};
        change(code[i] * wide + i + 1, 1);
    }
    for (int node = size - 1; node > 0; node--) tree[node] = join(tree[2 * node], tree[2 * node + 1]);
    vector<vector<int>> answers;
    for (const auto& e : events) {
        int a = e[1], b = e[2];
        if (e[0] == 1) {
            change(now[a - 1] * wide + a, -1);
            change(b * wide + a, 1);
            now[a - 1] = b;
            int node = size + a - 1;
            tree[node] = {b, 1, 0, 0};
            for (node /= 2; node > 0; node /= 2) tree[node] = join(tree[2 * node], tree[2 * node + 1]);
            continue;
        }
        Summary best;
        for (int lo = a - 1 + size, hi = b + size; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) best = join(best, tree[lo++]);  // viz: join
            if (hi & 1) best = join(best, tree[--hi]);  // viz: joinr
        }
        vector<int> found;
        for (auto [c, k] : {pair<int, int>{best.a, best.x}, pair<int, int>{best.b, best.y}}) {
            if (!k) continue;
            int times = upto(upper_bound(keys.begin(), keys.end(), c * wide + b) - keys.begin()) -
                        upto(lower_bound(keys.begin(), keys.end(), c * wide + a) - keys.begin());
            if (3 * times >= b - a + 1) found.push_back(c);
        }
        sort(found.begin(), found.end());
        answers.push_back(found);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> code(n);
    for (int& c : code) cin >> c;
    vector<array<int, 3>> events(q);
    for (auto& e : events) cin >> e[0] >> e[1] >> e[2];
    for (const auto& found : commonCodes(code, events)) {
        if (found.empty()) cout << -1;
        for (size_t i = 0; i < found.size(); i++) cout << (i ? " " : "") << found[i];
        cout << '\n';
    }
    return 0;
}
