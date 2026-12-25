#include <bits/stdc++.h>
using namespace std;

// ring has '.' and '#'. Return the number of winning (first pot, length) moves.
int countWinningMoves(const string& ring, const vector<int>& sizes) {
    int n = ring.size();
    vector<int> g(n + 1, 0);
    for (int length = 1; length <= n; length++) {
        vector<char> seen(4096, 0);
        for (int s : sizes)
            for (int i = 0; i + s <= length; i++) seen[g[i] ^ g[length - s - i]] = 1;
        int value = 0;
        while (seen[value]) value++;
        g[length] = value;  // viz: length
    }
    size_t cut = ring.find('#');
    if (cut == string::npos) {
        int zero = 0;
        for (int s : sizes) zero += g[n - s] == 0;
        return n * zero;
    }
    vector<int> runs;
    int run = 0, total = 0;
    for (int i = 1; i <= n; i++) {
        if (ring[(cut + i) % n] == '.') {
            run++;
        } else if (run > 0) {
            runs.push_back(run);
            total ^= g[run];
            run = 0;
        }
    }
    int cnt = 0;
    for (int length : runs) {
        int rest = total ^ g[length];
        for (int s : sizes)
            for (int i = 0; i + s <= length; i++) cnt += (g[i] ^ g[length - s - i]) == rest;
    }
    return cnt;
}

int main() {
    int n, t;
    cin >> n >> t;
    vector<int> sizes(t);
    for (int& s : sizes) cin >> s;
    string ring;
    cin >> ring;
    cout << countWinningMoves(ring, sizes) << '\n';
    return 0;
}
