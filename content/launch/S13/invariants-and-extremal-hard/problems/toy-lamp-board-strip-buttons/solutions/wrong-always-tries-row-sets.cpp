#include <bits/stdc++.h>
using namespace std;

int main() {
    int R, C, a, b;
    cin >> R >> C >> a >> b;
    vector<long long> line(a, 0);
    for (int i = 0; i < R; i++) {
        string row;
        cin >> row;
        for (int j = 0; j < C; j++) if (row[j] == '1') line[j % a] ^= 1LL << (i % b);
    }
    int best = a * b;
    for (long long flipped = 0; flipped < (1LL << b); flipped++) {
        int lit = 0;
        for (long long x : line) {
            int c = __builtin_popcountll(flipped ^ x);
            lit += min(c, b - c);
        }
        best = min(best, lit);
    }
    cout << best << '\n';
}
