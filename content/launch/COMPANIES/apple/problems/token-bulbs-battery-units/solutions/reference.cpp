#include <bits/stdc++.h>
using namespace std;

// Battery units used when the board goes up t times from a.
long long bulbUnits(const vector<int>& cost, long long a, long long t) {
    long long total = 0;
    for (int i = 0; i < (int)cost.size(); i++) {
        long long flips = ((a + t) >> i) - (a >> i);
        total += flips * cost[i];  // viz: bulb
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int bulbs, q;
    cin >> bulbs >> q;
    vector<int> cost(bulbs);
    for (int& x : cost) cin >> x;
    while (q--) {
        long long a, t;
        cin >> a >> t;
        cout << bulbUnits(cost, a, t) << '\n';
    }
    return 0;
}
