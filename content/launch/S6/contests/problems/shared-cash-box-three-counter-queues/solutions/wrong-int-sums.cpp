#include <bits/stdc++.h>
using namespace std;

struct Block {
    int need, net;
};

// true when block a should be done before block b
static bool before(const Block& a, const Block& b) {
    bool gainA = a.net >= 0, gainB = b.net >= 0;
    if (gainA != gainB) return gainA;
    if (gainA) return a.need < b.need;
    return a.need + a.net > b.need + b.net;
}

// queues[i] is the list of {c, r} orders of counter i. Return the smallest starting amount.
long long minCash(const vector<vector<pair<int, int>>>& queues) {
    vector<Block> blocks;
    for (const auto& orders : queues) {
        vector<Block> stack;
        for (auto [c, r] : orders) {
            Block block = {c, (long long)r - c};
            while (!stack.empty() && before(block, stack.back())) {
                Block first = stack.back();
                stack.pop_back();
                block.need = max(first.need, (int)(block.need - first.net));  // viz: glue
                block.net += first.net;
            }
            stack.push_back(block);
        }
        blocks.insert(blocks.end(), stack.begin(), stack.end());
    }
    stable_sort(blocks.begin(), blocks.end(), before);
    long long start = 0, change = 0;
    for (const Block& block : blocks) {
        start = (int)max(start, (long long)(int)(block.need - (int)change));  // viz: take
        change += block.net;
    }
    return start;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k;
    cin >> k;
    vector<vector<pair<int, int>>> queues(k);
    for (auto& orders : queues) {
        int t;
        cin >> t;
        orders.resize(t);
        for (auto& order : orders) cin >> order.first >> order.second;
    }
    cout << minCash(queues) << '\n';
    return 0;
}
