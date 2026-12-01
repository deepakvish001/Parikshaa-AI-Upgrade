#include <bits/stdc++.h>
using namespace std;

// Wrong: swaps the colour when the tile is in the bottom half OR in the right half.
// Only the bottom-right copy is swapped, so tiles like (1, 2) come out "L".
char tileColour(int k, long long r, long long c) {
    if (k == 0) return 'D';
    long long half = 1LL << (k - 1);
    bool flip = r > half || c > half;
    long long nr = r > half ? r - half : r;
    long long nc = c > half ? c - half : c;
    char inner = tileColour(k - 1, nr, nc);
    if (flip) return inner == 'D' ? 'L' : 'D';
    return inner;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int k;
        long long r, c;
        cin >> k >> r >> c;
        cout << tileColour(k, r, c) << '\n';
    }
    return 0;
}
