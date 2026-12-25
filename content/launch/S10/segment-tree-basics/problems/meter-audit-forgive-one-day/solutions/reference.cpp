#include <bits/stdc++.h>
using namespace std;

struct Part {
    long long total = 0, smallest = 0, start = 0, end = 0, inside = 0, start1 = 0, end1 = 0, inside1 = 0;
    long long largest = -1000000000000000000LL;
};

static Part leafPart(long long x) {
    long long k = max(x, 0LL);
    return {x, min(x, 0LL), k, k, k, k, k, k, x};
}

static Part join(const Part& a, const Part& b) {
    Part c;
    c.total = a.total + b.total;
    c.smallest = min(a.smallest, b.smallest);
    c.start = max(a.start, a.total + b.start);
    c.end = max(b.end, b.total + a.end);
    c.inside = max({a.inside, b.inside, a.end + b.start});
    c.start1 = max({a.start1, a.total + b.start1, a.total - a.smallest + b.start});
    c.end1 = max({b.end1, b.total + a.end1, b.total - b.smallest + a.end});
    c.inside1 = max({a.inside1, b.inside1, a.end1 + b.start, a.end + b.start1});
    c.largest = max(a.largest, b.largest);
    return c;
}
// events: {type, a, b}. Return the answers of type 2.
vector<long long> bestStretch(const vector<int>& v, const vector<array<int, 3>>& events) {
    int n = v.size(), size = 1;
    while (size < n) size *= 2;
    vector<Part> tree(2 * size);
    for (int i = 0; i < n; i++) tree[size + i] = leafPart(v[i]);
    for (int k = size - 1; k > 0; k--) tree[k] = join(tree[2 * k], tree[2 * k + 1]);
    vector<long long> answers;
    for (const auto& e : events) {
        if (e[0] == 1) {
            int k = size + e[1] - 1;
            tree[k] = leafPart(e[2]);
            for (k /= 2; k > 0; k /= 2) tree[k] = join(tree[2 * k], tree[2 * k + 1]);  // viz: pull
            continue;
        }
        vector<int> left, right;
        for (int lo = size + e[1] - 1, hi = size + e[2]; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) left.push_back(lo++);
            if (hi & 1) right.push_back(--hi);
        }
        left.insert(left.end(), right.rbegin(), right.rend());
        Part acc;
        for (int k : left) {
            acc = join(acc, tree[k]);  // viz: join
        }
        answers.push_back(acc.largest > 0 ? acc.inside1 : acc.largest);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> v(n);
    for (int& s : v) cin >> s;
    vector<array<int, 3>> events(q);
    for (auto& e : events) cin >> e[0] >> e[1] >> e[2];
    for (long long a : bestStretch(v, events)) cout << a << '\n';
    return 0;
}
