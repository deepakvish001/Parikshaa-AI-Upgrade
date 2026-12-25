#include <bits/stdc++.h>
using namespace std;

// v[1..n] are the vibrations, queries holds {l, r, x}. Return one answer a query.
vector<long long> calmWindows(int n, const vector<int>& v, const vector<array<int, 3>>& queries) {
    vector<int> parent(n + 1), first(n + 1), last(n + 1), order(n), by(queries.size());
    vector<char> calm(n + 2, 0);
    vector<long long> tree(n + 1, 0), answer(queries.size(), 0);
    iota(parent.begin(), parent.end(), 0);
    iota(order.begin(), order.end(), 1);
    iota(by.begin(), by.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) { return v[a] < v[b]; });
    sort(by.begin(), by.end(), [&](int a, int b) { return queries[a][2] < queries[b][2]; });
    auto root = [&](int i) {
        while (parent[i] != i) i = parent[i] = parent[parent[i]];
        return i;
    };
    auto add = [&](int i, long long delta) {
        for (; i <= n; i += i & -i) tree[i] += delta;
    };
    auto upto = [&](int i) {
        long long s = 0;
        for (; i > 0; i &= i - 1) s += tree[i];
        return s;
    };
    auto windows = [](long long m) { return m * (m + 1) / 2; };
    int done = 0;
    for (int k : by) {
        auto [l, r, x] = queries[k];
        while (done < n && v[order[done]] <= x) {
            int i = order[done++];
            calm[i] = 1;
            int lo = i, hi = i;
            for (int j : {i - 1, i + 1}) {
                if (!calm[j]) continue;
                int t = root(j);
                add(first[t], -windows(last[t] - first[t] + 1));
                parent[t] = i;
                lo = min(lo, first[t]);
                hi = std::max(hi, last[t]);
            }
            first[i] = lo;
            last[i] = hi;
            add(lo, windows(hi - lo + 1));  // viz: join
        }
        long long total = 0;
        int left = l, right = r;
        if (calm[l]) {
            int end = min(last[root(l)], r);
            total += windows(end - l + 1);
            left = end + 1;
        }
        if (left <= r && calm[r]) {
            int start = first[root(r)];
            total += windows(r - start + 1);
            right = start - 1;
        }
        if (left <= right) total += upto(right) - upto(left - 1);
        answer[k] = total;  // viz: ask
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> v(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> v[i];
    vector<array<int, 3>> queries(q);
    for (auto& a : queries) cin >> a[0] >> a[1] >> a[2];
    for (long long a : calmWindows(n, v, queries)) cout << a << '\n';
    return 0;
}
