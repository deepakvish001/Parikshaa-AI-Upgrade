#include <bits/stdc++.h>
using namespace std;

long long minInkCost(int n, int k, const vector<int>& a, const vector<long long>& w) {
    const long long INF = 1LL << 61;
    vector<long long> stored(k + 1, INF);
    stored[0] = 0;
    long long offset = 0, cheapest = 0;
    int last = 0;
    for (int colour : a) {
        if (colour == last) continue;
        long long price = w[colour - 1];
        long long keep = stored[colour] >= INF ? INF : stored[colour] + offset;
        offset += price;
        stored[colour] = INF;
        long long value = std::min(keep, cheapest + price);  // viz: move
        stored[last] = value - offset;
        cheapest = value;
        last = colour;
    }
    return cheapest;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    vector<long long> w(k);
    for (int& x : a) cin >> x;
    for (auto& x : w) cin >> x;
    cout << minInkCost(n, k, a, w) << '\n';
    return 0;
}
