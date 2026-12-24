#include <bits/stdc++.h>
using namespace std;

int fewestMoves(int n) {
    vector<int> moves(n + 1, 0);
    for (int x = 2; x <= n; x++) {
        int best = moves[x - 1];
        if (x % 2 == 0) best = min(best, moves[x / 2]);
        if (x % 3 == 0) best = min(best, moves[x / 3]);
        moves[x] = best + 1;  // viz: count
    }
    return moves[n];
}

int main() {
    int n;
    cin >> n;
    cout << fewestMoves(n) << '\n';
    return 0;
}
