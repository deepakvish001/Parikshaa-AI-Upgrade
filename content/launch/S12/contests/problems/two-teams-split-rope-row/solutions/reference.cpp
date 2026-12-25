#include <bits/stdc++.h>
using namespace std;

struct Blocks {
    int n, m, groups;
    vector<int> root, size, log, first, last;
    vector<pair<int, int>> ends;

    int find(int a) const {
        while (root[a] != a) a = root[a];
        return a;
    }
    void join(int i) {
        int a = find(ends[i].first), b = find(ends[i].second);
        if (a == b) return;
        if (size[a] < size[b]) swap(a, b);
        root[b] = a;
        size[a] += size[b];
        log.push_back(b);
        groups--;
    }
    void add(int lo, int hi) {
        for (int i = lo; i <= hi; i++) join(i);
    }
    void undo(size_t mark) {
        while (log.size() > mark) {
            int b = log.back();
            log.pop_back();
            size[root[b]] -= size[b];
            root[b] = b;
            groups++;
        }
    }
    void lower(int lo, int hi, int rlo, int rhi) {
        if (lo > hi) return;
        int mid = (lo + hi) / 2;
        size_t start = log.size();
        add(mid, min(hi, rlo) - 1);
        int r = max(rlo, mid) - 1;
        while (groups > 1 && r < min(rhi, m)) join(++r);
        first[mid] = groups == 1 ? r : m + 1;  // viz: low
        undo(start);
        if (lo < mid) add(max(mid - 1, 1), min(hi, rlo) - 1);
        lower(lo, mid - 1, rlo, first[mid]);
        undo(start);
        if (mid < hi) add(max(rlo, hi), first[mid] - 1);
        lower(mid + 1, hi, first[mid], rhi);
        undo(start);
    }
    void upper(int lo, int hi, int rlo, int rhi) {
        if (lo > hi) return;
        int mid = (lo + hi) / 2;
        size_t start = log.size();
        add(lo, mid - 1);
        int r = rhi, low = max(rlo, mid - 1);
        while (groups > 1 && r > low) join(r--);
        last[mid] = groups == 1 ? r : mid - 1;  // viz: high
        undo(start);
        if (lo < mid) add(last[mid] + 1, rhi);
        upper(lo, mid - 1, rlo, last[mid]);
        undo(start);
        if (mid < hi) add(lo, mid);
        upper(mid + 1, hi, last[mid], rhi);
        undo(start);
    }
};

long long countBlocks(int n, const vector<pair<int, int>>& ropes) {
    Blocks s;
    s.n = n;
    s.m = ropes.size();
    s.groups = n;
    s.root.resize(n + 1);
    iota(s.root.begin(), s.root.end(), 0);
    s.size.assign(n + 1, 1);
    s.first.assign(s.m + 1, 0);
    s.last.assign(s.m + 1, 0);
    s.ends.push_back({0, 0});
    s.ends.insert(s.ends.end(), ropes.begin(), ropes.end());
    s.lower(1, s.m, 1, s.m + 1);
    s.upper(1, s.m, 0, s.m);
    long long total = 0;
    for (int l = 1; l <= s.m; l++) total += max(0, s.last[l] - max(s.first[l], l) + 1);
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> ropes(m);
    for (auto& [u, v] : ropes) cin >> u >> v;
    cout << countBlocks(n, ropes) << '\n';
    return 0;
}
