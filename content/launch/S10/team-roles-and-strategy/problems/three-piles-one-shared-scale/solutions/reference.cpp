#include <bits/stdc++.h>
using namespace std;

// piles: three lists of {minutes, fee per minute}, top slip first. Return the smallest total fee.
long long leastFees(const vector<vector<pair<int, int>>>& piles) {
    struct Block {
        long long minutes, rate, inside;
    };
    vector<Block> blocks;
    for (const auto& pile : piles) {
        vector<Block> stack;
        for (auto [d, w] : pile) {
            Block b{d, w, (long long)d * w};
            while (!stack.empty() && b.rate * stack.back().minutes > stack.back().rate * b.minutes) {
                Block top = stack.back();
                stack.pop_back();
                b.inside += top.inside + b.rate * top.minutes;  // viz: merge
                b.minutes += top.minutes;
                b.rate += top.rate;
            }
            stack.push_back(b);  // viz: push
        }
        blocks.insert(blocks.end(), stack.begin(), stack.end());
    }
    sort(blocks.begin(), blocks.end(), [](const Block& x, const Block& y) { return x.rate * y.minutes > y.rate * x.minutes; });
    long long clock = 0, total = 0;
    for (const Block& b : blocks) {
        total += b.rate * clock + b.inside;  // viz: weigh
        clock += b.minutes;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    vector<int> size(3);
    for (int& x : size) cin >> x;
    vector<vector<pair<int, int>>> piles(3);
    for (int p = 0; p < 3; p++) {
        piles[p].resize(size[p]);
        for (auto& [d, w] : piles[p]) cin >> d >> w;
    }
    cout << leastFees(piles) << '\n';
    return 0;
}
