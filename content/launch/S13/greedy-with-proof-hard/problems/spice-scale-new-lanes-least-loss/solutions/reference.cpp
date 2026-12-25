#include <bits/stdc++.h>
using namespace std;

// lanes[c] is a list of pairs (t, w), front first. Return one value for each c.
vector<long long> leastLosses(const vector<vector<pair<int, int>>>& lanes) {
    vector<pair<long long, long long>> blocks;  // (time, weight), lane after lane
    vector<size_t> first = {0};
    vector<long long> inside;
    for (const auto& lane : lanes) {
        size_t low = blocks.size();
        long long clock = 0, loss = 0;
        for (const auto& farmer : lane) {
            long long t = farmer.first, w = farmer.second;
            clock += t;
            loss += clock * w;
            while (blocks.size() > low && blocks.back().second * t < w * blocks.back().first) {
                t += blocks.back().first;
                w += blocks.back().second;
                blocks.pop_back();
            }
            blocks.push_back({t, w});
        }
        first.push_back(blocks.size());
        inside.push_back(loss);
    }
    size_t size = blocks.size();
    vector<size_t> order(size), rankOf(size);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](size_t x, size_t y) {
        return blocks[x].second * blocks[y].first > blocks[y].second * blocks[x].first;
    });
    for (size_t p = 0; p < size; p++) rankOf[order[p]] = p + 1;
    vector<long long> times(size + 1, 0), weights(size + 1, 0), answers;
    long long total = 0, allWeight = 0;
    for (size_t c = 0; c < lanes.size(); c++) {
        total += inside[c];
        for (size_t i = first[c]; i < first[c + 1]; i++) {
            long long before = 0, weightBefore = 0;
            for (size_t x = rankOf[i]; x; x &= x - 1) {
                before += times[x];
                weightBefore += weights[x];
            }
            total += before * blocks[i].second + blocks[i].first * (allWeight - weightBefore);
        }
        for (size_t i = first[c]; i < first[c + 1]; i++) {
            allWeight += blocks[i].second;
            for (size_t x = rankOf[i]; x <= size; x += x & -x) {
                times[x] += blocks[i].first;
                weights[x] += blocks[i].second;
            }
        }
        answers.push_back(total);  // viz: lane
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k;
    cin >> k;
    vector<vector<pair<int, int>>> lanes(k);
    for (auto& lane : lanes) {
        int m;
        cin >> m;
        lane.resize(m);
        for (auto& farmer : lane) cin >> farmer.first >> farmer.second;
    }
    for (long long x : leastLosses(lanes)) cout << x << '\n';
    return 0;
}
