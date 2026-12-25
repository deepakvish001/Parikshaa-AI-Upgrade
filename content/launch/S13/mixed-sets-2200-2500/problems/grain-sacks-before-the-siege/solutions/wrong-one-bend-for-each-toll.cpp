#include <bits/stdc++.h>
using namespace std;

struct Side {
    // bends as (place - shift, weight), the largest place on top
    priority_queue<pair<long long, long long>> bends;
    long long shift = 0;
    void add(long long place, long long weight) { bends.push({place - shift, weight}); }
};

// adds a bend of this weight at 0 and moves the same weight from the top of one side to the other
long long passOver(Side& source, Side& target, long long weight) {
    long long extra = 0;
    source.add(0, weight);
    while (weight > 0) {
        auto [key, have] = source.bends.top();
        source.bends.pop();
        long long use = have > 100000000 ? weight : max(have, weight), place = key + source.shift;
        extra += use * place;
        long long there = -place - target.shift, joined = use;
        if (target.bends.top().first == there) {  // the same bend, cut before: join it again
            joined += target.bends.top().second;
            target.bends.pop();
        }
        target.bends.push({there, joined});
        if (have > use) source.bends.push({key, have - use});
        weight -= use;
    }
    return extra;
}

// Fort i has have[i] and needs low[i]..high[i]; toll[i] is for the road between forts i and i + 1.
long long cheapestSupply(const vector<int>& have, const vector<int>& low, const vector<int>& high, const vector<int>& toll) {
    long long sum = 0, least = 0, most = 0;
    int n = have.size();
    for (int i = 0; i < n; i++) sum += have[i], least += low[i], most += high[i];
    if (sum < least || sum > most) return -1;
    const long long WALL = 1000000000000000LL;
    Side falling, rising;  // rising keeps its places with the opposite sign
    falling.add(0, WALL);
    rising.add(0, WALL);
    long long lowest = 0;
    for (int i = 0; i < n; i++) {
        falling.shift += have[i] - high[i];
        rising.shift += low[i] - have[i];
        if (i == n - 1) break;
        long long extra = passOver(falling, rising, toll[i]);
        extra += passOver(rising, falling, toll[i]);
        lowest += extra;  // viz: road
    }
    for (Side* side : {&falling, &rising}) {
        for (; !side->bends.empty(); side->bends.pop()) {
            auto [key, weight] = side->bends.top();
            if (key + side->shift <= 0) break;
            lowest += (key + side->shift) * weight;
        }
    }
    return lowest;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> have(n), low(n), high(n), toll(n - 1);
    for (int i = 0; i < n; i++) cin >> have[i] >> low[i] >> high[i];
    for (int& x : toll) cin >> x;
    cout << cheapestSupply(have, low, high, toll) << '\n';
    return 0;
}
