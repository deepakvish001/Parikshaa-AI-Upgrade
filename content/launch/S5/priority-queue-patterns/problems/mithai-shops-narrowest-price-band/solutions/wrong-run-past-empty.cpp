#include <bits/stdc++.h>
using namespace std;

struct Band {
    long long lo, hi;
    int count;
};

// WRONG: when a shop runs out of prices it keeps merging the other shops, so later "bands" no longer
// hold a price from every shop and can look narrower than any real band.
// k-way merge: the heap holds one (price, shop, index) per shop, the cheapest price not yet passed.
// The heads always hold one price from every shop, so [smallest head, largest head] covers all shops.
// Each pop of a new smallest price lo gives the narrowest band that starts at lo.
Band narrowestBand(const vector<vector<long long>>& shops) {
    typedef tuple<long long, int, int> T;
    priority_queue<T, vector<T>, greater<T>> heap;
    long long curMax = 0;
    for (int j = 0; j < (int)shops.size(); j++) {
        heap.push({shops[j][0], j, 0});
        curMax = max(curMax, shops[j][0]);
    }
    long long best = -1, lo = 0, hi = 0, last = -1;
    int count = 0;
    while (true) {
        auto [v, j, idx] = heap.top();
        heap.pop();
        long long width = curMax - v;
        if (best == -1 || width < best) {
            best = width;
            lo = v;
            hi = curMax;
            count = 1;
            last = v;
        } else if (width == best && v != last) {
            count++;
            last = v;
        }
        if (idx + 1 == (int)shops[j].size()) {
            if (heap.empty()) break;
            continue;  // WRONG: keeps going without shop j
        }
        long long nxt = shops[j][idx + 1];
        heap.push({nxt, j, idx + 1});
        curMax = max(curMax, nxt);
    }
    return {lo, hi, count};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int k;
        cin >> k;
        vector<vector<long long>> shops(k);
        for (auto& s : shops) {
            int m;
            cin >> m;
            s.resize(m);
            for (auto& x : s) cin >> x;
        }
        Band b = narrowestBand(shops);
        out += to_string(b.lo) + " " + to_string(b.hi) + " " + to_string(b.count) + "\n";
    }
    cout << out;
    return 0;
}
