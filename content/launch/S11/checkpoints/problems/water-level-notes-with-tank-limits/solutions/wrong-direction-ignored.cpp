#include <bits/stdc++.h>
using namespace std;

struct Groups {
    vector<int> parent;
    vector<long long> diff;
    int find(int v) {
        if (parent[v] == v) return v;
        int r = find(parent[v]);
        if (parent[v] != r) diff[v] += diff[parent[v]];
        parent[v] = r;
        return r;
    }
};

vector<long long> checkNotes(const vector<int>& h, const vector<array<int, 3>>& notes) {
    int n = h.size();
    Groups g;
    g.parent.resize(n + 1);
    g.diff.assign(n + 1, 0);
    vector<long long> low(n + 1, 0), high(n + 1, 0);
    vector<int> sz(n + 1, 1);
    for (int v = 0; v <= n; v++) g.parent[v] = v;
    for (int v = 1; v <= n; v++) high[v] = h[v - 1];
    vector<long long> result;
    for (const auto& note : notes) {
        int x = note[0], y = note[1];
        long long d = note[2];
        int a = g.find(x), b = g.find(y);
        long long px = g.diff[x], py = g.diff[y], answer = 0;
        if (a == b) {
            if (llabs(py - px) == llabs(d)) answer = high[a] - low[a] + 1;
        } else {
            long long shift = px + d - py;
            if (sz[a] < sz[b]) {
                swap(a, b);
                shift = -shift;
            }
            long long lo = max(low[a], low[b] - shift);
            long long hi = min(high[a], high[b] - shift);
            if (lo <= hi) {
                g.parent[b] = a;
                g.diff[b] = shift;
                sz[a] += sz[b];
                low[a] = lo;
                high[a] = hi;
                answer = hi - lo + 1;
            }
        }
        result.push_back(answer);  // viz: note
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> h(n);
    for (int& v : h) cin >> v;
    vector<array<int, 3>> notes(q);
    for (auto& t : notes) cin >> t[0] >> t[1] >> t[2];
    for (long long v : checkNotes(h, notes)) cout << v << '\n';
    return 0;
}
