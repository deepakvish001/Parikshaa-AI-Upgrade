#include <bits/stdc++.h>
using namespace std;

struct Block {
    long long total = 0, cap = (long long)1e18, need = 0;
};

Block joinBlocks(const Block& L, const Block& R) {
    Block res;
    res.total = L.total + R.total;
    res.cap = min(L.cap + R.total, R.cap);
    res.need = L.cap >= R.need ? max(L.need, R.need - L.total) : (long long)1e18;
    return res;
}
// events holds {kind, first, second, x}. Return the answers of the events of kind 2.
vector<long long> walkStations(const vector<long long>& a, long long C, const vector<array<long long, 4>>& events) {
    int size = 1;
    while (size < (int)a.size()) size *= 2;
    vector<Block> t(2 * size);
    auto leaf = [&](int node, long long v) { t[node] = {v, C, max(0LL, -v)}; };
    for (int i = 0; i < (int)a.size(); i++) leaf(size + i, a[i]);
    for (int node = size - 1; node > 0; node--) t[node] = joinBlocks(t[2 * node], t[2 * node + 1]);
    vector<long long> answers;
    for (auto& e : events) {
        if (e[0] == 1) {
            int node = size + e[1] - 1;
            leaf(node, e[2]);
            for (node /= 2; node; node /= 2) t[node] = joinBlocks(t[2 * node], t[2 * node + 1]);
            continue;
        }
        vector<int> first, last;
        for (int lo = size + e[1] - 1, hi = size + e[2]; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) first.push_back(lo++);
            if (hi & 1) last.push_back(--hi);
        }
        first.insert(first.end(), last.rbegin(), last.rend());
        long long x = e[3];
        for (int node : first) {
            if (x >= t[node].need) {
                x = min(x + t[node].total, t[node].cap);  // viz: block
                continue;
            }
            while (node < size) {
                node *= 2;
                if (x >= t[node].need) {
                    x = min(x + t[node].total, t[node].cap);
                    node++;
                }
            }
            x = -(node - size + 1);  // viz: stop
            break;
        }
        answers.push_back(x);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    long long C;
    cin >> n >> q >> C;
    vector<long long> a(n);
    for (auto& v : a) cin >> v;
    vector<array<long long, 4>> events(q);
    for (auto& e : events) {
        e = {0, 0, 0, 0};
        cin >> e[0] >> e[1] >> e[2];
        if (e[0] == 2) cin >> e[3];
    }
    for (long long v : walkStations(a, C, events)) cout << v << '\n';
    return 0;
}
