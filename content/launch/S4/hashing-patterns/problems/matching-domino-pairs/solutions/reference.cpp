#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    // key of a turned tile: smaller * (10^9 + 1) + larger, unique because larger <= 10^9
    unordered_map<long long, int> cnt;   // key -> how many tiles so far show these 2 numbers
    cnt.reserve(2 * n + 1);
    long long pairs = 0;
    for (int i = 0; i < n; i++) {
        long long a, b;
        cin >> a >> b;
        long long lo = min(a, b), hi = max(a, b);   // turn the tile so the smaller number comes first
        long long key = lo * 1000000001LL + hi;
        int seen = cnt[key];
        pairs += seen;   // viz: tile
        cnt[key] = seen + 1;
    }
    cout << pairs << "\n";
    return 0;
}
