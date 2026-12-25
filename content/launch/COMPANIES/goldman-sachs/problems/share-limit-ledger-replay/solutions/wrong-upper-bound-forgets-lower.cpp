#include <bits/stdc++.h>
using namespace std;

struct Block {
    long long add, low, high;
};

static long long run(const Block& b, long long h) {
    long long t = h + b.add;
    if (t < b.low) t = b.low;
    if (t > b.high) t = b.high;
    return t;
}
vector<long long> replayLedger(long long limit, const vector<long long>& orders, const vector<array<long long, 4>>& requests) {
    int size = 1;
    while (size < (int)orders.size()) size *= 2;
    vector<Block> tree(2 * size, Block{0, 0, limit});
    for (size_t i = 0; i < orders.size(); i++) tree[size + i].add = orders[i];
    auto join = [&](int node) {
        const Block& a = tree[2 * node];
        const Block& b = tree[2 * node + 1];
        tree[node] = Block{a.add + b.add, run(b, a.low), min(b.high, a.high + b.add)};
    };
    for (int node = size - 1; node > 0; node--) join(node);  // viz: join
    vector<long long> answers;
    for (const auto& request : requests) {
        if (request[0] == 1) {
            int node = size + (int)request[1] - 1;
            tree[node].add = request[2];
            for (node /= 2; node > 0; node /= 2) join(node);
            continue;
        }
        long long holding = request[3];
        vector<int> later;
        for (int left = (int)request[1] - 1 + size, right = (int)request[2] + size; left < right; left /= 2, right /= 2) {
            if (left & 1) holding = run(tree[left++], holding);
            if (right & 1) later.push_back(--right);
        }
        for (int i = (int)later.size() - 1; i >= 0; i--) holding = run(tree[later[i]], holding);
        answers.push_back(holding);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    long long limit;
    cin >> n >> q >> limit;
    vector<long long> orders(n);
    for (auto& v : orders) cin >> v;
    vector<array<long long, 4>> requests(q);
    for (auto& r : requests) {
        cin >> r[0] >> r[1] >> r[2];
        r[3] = 0;
        if (r[0] == 2) cin >> r[3];
    }
    for (long long answer : replayLedger(limit, orders, requests)) cout << answer << '\n';
    return 0;
}
