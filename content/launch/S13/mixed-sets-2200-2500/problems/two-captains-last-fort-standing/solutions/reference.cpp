#include <bits/stdc++.h>
using namespace std;

// blocks holds (sacks, count), orders holds (letter, turns) in the order of play. Return the last store.
int lastStore(const vector<pair<int, int>>& blocks, const vector<pair<char, int>>& orders) {
    const long long WALL = 1000000000000LL;
    vector<int> values;
    for (auto [sacks, amount] : blocks) values.push_back(sacks);
    sort(values.begin(), values.end());
    values.erase(unique(values.begin(), values.end()), values.end());
    auto enough = [&](int need) {
        // even groups are zeros, odd groups are ones; walls of zeros stand at both ends
        vector<long long> size{WALL}, start{1 - WALL};
        long long at = 1;
        for (auto [sacks, amount] : blocks) {
            if ((sacks >= need) == (size.size() % 2 == 1)) {
                size.push_back(amount);
                start.push_back(at);
            } else {
                size.back() += amount;
            }
            at += amount;
        }
        if (size.size() % 2 == 1) {
            size.back() += WALL;
        } else {
            size.push_back(WALL);
            start.push_back(at);
        }
        int g = size.size();
        vector<int> before(g), after(g);
        vector<char> gone(g, 0);
        using Item = pair<long long, int>;
        priority_queue<Item, vector<Item>, greater<Item>> heaps[2];
        for (int i = 0; i < g; i++) {
            before[i] = i - 1, after[i] = i + 1;
            if (i > 0 && i < g - 1) heaps[i % 2].push({size[i], i});
        }
        long long won = 0, lost = 0;
        for (int j = (int)orders.size() - 1; j >= 0; j--) {
            int kind = orders[j].first == 'A' ? 0 : 1;
            if (kind == 0) {
                won += orders[j].second;  // viz: grow
            } else {
                lost += orders[j].second;  // viz: shrink
            }
            long long shift = kind == 0 ? won - lost : lost - won;
            auto& heap = heaps[kind];
            while (!heap.empty() && heap.top().first <= shift) {
                auto [length, i] = heap.top();
                heap.pop();
                if (gone[i] || size[i] != length) continue;
                int left = before[i], right = after[i];
                gone[i] = gone[right] = 1;
                size[left] += size[i] + size[right];
                after[left] = after[right];
                if (after[left] < g) before[after[left]] = left;
                if (size[left] < WALL / 2) heaps[1 - kind].push({size[left], left});
            }
        }
        int i = 0;
        while (after[i] < g && start[after[i]] - (after[i] % 2 ? won : lost) <= 1) i = after[i];
        return i % 2 == 1;
    };
    int lo = 0, hi = (int)values.size() - 1;
    while (lo < hi) {
        int mid = (lo + hi + 1) / 2;
        if (enough(values[mid])) {
            lo = mid;
        } else {
            hi = mid - 1;
        }
    }
    return values[lo];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, k;
    cin >> m >> k;
    vector<pair<int, int>> blocks(m);
    vector<pair<char, int>> orders(k);
    for (auto& [sacks, amount] : blocks) cin >> sacks >> amount;
    for (auto& [letter, turns] : orders) cin >> letter >> turns;
    cout << lastStore(blocks, orders) << '\n';
    return 0;
}
