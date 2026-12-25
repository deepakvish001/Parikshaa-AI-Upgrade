#include <bits/stdc++.h>
using namespace std;

// Returns {side of the tile, number of tiles}.
pair<long long, long long> fewestTiles(long long a, long long b, long long m) {
    long long g = a, rest = b;
    while (rest != 0) {
        long long next_rest = g % rest;
        g = rest;
        rest = next_rest;
    }
    long long side = 1;
    for (long long d = 1; d * d <= g; d++) {
        if (g % d != 0) continue;  // viz: try
        if (d <= m && d > side) side = d;
        if (g / d <= m && g / d > side) side = g / d;
    }
    return {side, (a / side) * (b / side)};
}

int main() {
    long long a, b, m;
    cin >> a >> b >> m;
    auto [side, tiles] = fewestTiles(a, b, m);
    cout << side << ' ' << tiles << '\n';
    return 0;
}
