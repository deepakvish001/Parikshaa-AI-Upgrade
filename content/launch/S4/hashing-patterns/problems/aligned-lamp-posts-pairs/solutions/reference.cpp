#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    // Count then add: post j pairs with every earlier post on its x line and on its y line.
    // An earlier post at the very same spot is on both lines, so it was added twice: take it
    // out twice, because 2 entries for 1 spot are the same post, not a pair.
    unordered_map<long long, int> cx, cy, cxy;
    cx.reserve(2 * n); cy.reserve(2 * n); cxy.reserve(2 * n);
    const long long OFF = 1000000000LL, SPAN = 2000000001LL;
    long long pairs = 0;
    for (int j = 0; j < n; j++) {
        long long x, y;
        cin >> x >> y;
        long long spot = (x + OFF) * SPAN + (y + OFF);  // 1 number per (x, y), below 4.1 * 10^18
        int &onx = cx[x], &ony = cy[y];
        int same = 0;
        auto it = cxy.find(spot);
        if (it != cxy.end()) same = it->second;
        pairs += (long long)onx + ony - 2LL * same;  // viz: pairs
        onx++;
        ony++;
        cxy[spot] = same + 1;  // viz: store
    }
    cout << pairs << "\n";
    return 0;
}
