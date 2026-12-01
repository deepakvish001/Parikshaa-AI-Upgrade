#include <bits/stdc++.h>
using namespace std;

char tileColour(int k, long long r, long long c) {
    // Base case: the level-0 pattern is one dark tile.
    if (k == 0) {
        char res = 'D';  // viz: base
        return res;
    }
    // The pattern of level k is four copies of level k - 1, each half wide.
    // 1LL: the shift must happen in 64 bits, because k - 1 can be up to 59.
    long long half = 1LL << (k - 1);
    bool flip = r > half && c > half;
    // Move (r, c) into its copy: subtract half from a row or column in the second half.
    long long nr = r > half ? r - half : r;
    long long nc = c > half ? c - half : c;
    // Leap of faith: tileColour(k - 1, ...) is right for the smaller pattern.
    char inner = tileColour(k - 1, nr, nc);
    char res;
    if (flip) {
        // Bottom-right copy: every colour is swapped.
        res = inner == 'D' ? 'L' : 'D';  // viz: flipped
    } else {
        res = inner;  // viz: same
    }
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int k;
        long long r, c;
        cin >> k >> r >> c;
        out += tileColour(k, r, c);
        out += '\n';
    }
    cout << out;
    return 0;
}
