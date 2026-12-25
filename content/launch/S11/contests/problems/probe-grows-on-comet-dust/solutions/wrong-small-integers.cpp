#include <bits/stdc++.h>
using namespace std;

struct Node { int left, right, cnt; long long tot; };
Node t[1000000];
int used = 1, got;
long long mass;
vector<int> vals;
int add(int old, int lo, int hi, int k, int x) {
    int node = used++;
    t[node] = t[old];
    t[node].cnt++;
    t[node].tot += x;
    if (lo < hi) {
        int mid = (lo + hi) / 2;
        if (k <= mid) t[node].left = add(t[old].left, lo, mid, k, x);
        else t[node].right = add(t[old].right, mid + 1, hi, k, x);
    }
    return node;
}
void walk(int u, int v, int lo, int hi) {
    int c = t[v].cnt - t[u].cnt;
    if (c == 0 || vals[lo] > mass) return;
    if (vals[hi] <= mass) {
        mass = (int)(mass + t[v].tot - t[u].tot);
        got += c;  // viz: block
        return;
    }
    int mid = (lo + hi) / 2;
    walk(t[u].left, t[v].left, lo, mid);
    walk(t[u].right, t[v].right, mid + 1, hi);
}
// missions[j] = {l, r, m}. Return {mass, caught} for every mission.
vector<pair<long long, int>> probeRuns(const vector<int>& a, const vector<array<int, 3>>& missions) {
    vals = a;
    sort(vals.begin(), vals.end());
    vals.erase(unique(vals.begin(), vals.end()), vals.end());
    int last = (int)vals.size() - 1;
    vector<int> roots(1, 0);
    for (int x : a) {
        int k = lower_bound(vals.begin(), vals.end(), x) - vals.begin();
        roots.push_back(add(roots.back(), 0, last, k, x));
    }
    vector<pair<long long, int>> out;
    for (auto& [l, r, m] : missions) {
        mass = m;
        got = 0;
        walk(roots[l - 1], roots[r], 0, last);
        out.push_back({mass, got});  // viz: done
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    vector<array<int, 3>> missions(q);
    for (auto& s : missions) cin >> s[0] >> s[1] >> s[2];
    for (auto& [w, c] : probeRuns(a, missions)) cout << w << ' ' << c << '\n';
    return 0;
}
