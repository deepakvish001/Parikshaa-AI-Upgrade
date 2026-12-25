#include <bits/stdc++.h>
using namespace std;

struct Block { long long shift, low, high, base, turn; };
static Block leafBlock(long long v, long long c) {
    long long base = max(0LL, v - c);
    return {v, min(c, max(0LL, v)), max(0LL, min(c, c + v)), base, c - (max(0LL, v) - base)};
}
static Block joinBlocks(const Block& p, const Block& s, long long c) {
    long long low = min(s.high, max(s.low, p.low + s.shift));
    long long high = min(s.high, max(s.low, p.high + s.shift));
    long long at0 = p.base + s.base + max(0LL, p.low - s.turn);
    long long atc = p.base + c - p.turn + s.base + max(0LL, p.high - s.turn);
    return {p.shift + s.shift, low, high, at0, c - (atc - at0)};
}
// Every request is {1, i, v} or {2, l, r, x}. Return {parcels, returned} for every request of type 2.
vector<pair<long long, long long>> shelfReport(int n, long long c, const vector<long long>& a, const vector<vector<long long>>& requests) {
    int size = 1;
    while (size < n) size *= 2;
    vector<Block> tree(2 * size, Block{0, 0, c, 0, c});
    for (int i = 0; i < n; i++) tree[size + i] = leafBlock(a[i], c);  // viz: leaf
    for (int i = size - 1; i > 0; i--) tree[i] = joinBlocks(tree[2 * i], tree[2 * i + 1], c);
    vector<pair<long long, long long>> answers;
    for (const auto& request : requests) {
        if (request[0] == 1) {
            int i = size + (int)request[1] - 1;
            tree[i] = leafBlock(request[2], c);
            for (i /= 2; i > 0; i /= 2) tree[i] = joinBlocks(tree[2 * i], tree[2 * i + 1], c);
            continue;
        }
        int lo = size + (int)request[1] - 1, hi = size + (int)request[2];
        long long x = request[3], back = 0;
        vector<int> front, rear;
        for (; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) front.push_back(lo++);
            if (hi & 1) rear.push_back(--hi);
        }
        front.insert(front.end(), rear.rbegin(), rear.rend());
        for (int node : front) {
            const Block& b = tree[node];
            back += b.base + max(0LL, x - b.turn);
            x = min(b.high, max(b.low, x + b.shift));
        }
        long long net = request[3] - x;
        for (int i = (int)request[1] - 1; i < (int)request[2] && (int)request[2] - (int)request[1] < 64; i++) net += a[i];
        if ((int)request[2] - (int)request[1] < 64) back = max(0LL, net);
        answers.push_back({x, back});
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    long long c;
    cin >> n >> c >> q;
    vector<long long> a(n);
    for (auto& v : a) cin >> v;
    vector<vector<long long>> requests(q);
    for (auto& request : requests) {
        long long kind;
        cin >> kind;
        request.assign(kind == 1 ? 3 : 4, kind);
        for (size_t k = 1; k < request.size(); k++) cin >> request[k];
    }
    for (auto& [x, back] : shelfReport(n, c, a, requests)) cout << x << ' ' << back << '\n';
    return 0;
}
