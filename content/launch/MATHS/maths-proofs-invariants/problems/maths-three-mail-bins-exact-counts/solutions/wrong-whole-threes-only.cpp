#include <bits/stdc++.h>
using namespace std;

// Return the moves as a string over A, B, C, or "-1".
string binMoves(int a, int b, int c, int x, int y, int z) {
    int have[3] = {a, b, c};
    int change[3] = {x - a, y - b, z - c};
    if (!change[0] && !change[1] && !change[2]) return "";
    if (change[0] + change[1] + change[2] != 0 || change[0] % 3 != 0 || change[1] % 3 != 0) return "-1";
    if ((a == 0) + (b == 0) + (c == 0) >= 2) return "-1";
    int total = 0;
    for (int d : change) total = -d > total ? -d : total;
    while ((change[0] + total) % 3 != 0) total++;
    int owed[3];
    for (int i = 0; i < 3; i++) owed[i] = (change[i] + total) / 3;
    string moves;
    while ((int)moves.size() < total) {
        for (int i = 0; i < 3; i++) {
            int j = (i + 1) % 3, k = (i + 2) % 3;
            if (owed[i] && have[j] && have[k]) {
                owed[i]--;  // viz: move
                have[i] += 2;
                have[j]--;
                have[k]--;
                moves += "ABC"[i];
                break;
            }
        }
    }
    return moves;
}

int main() {
    int a, b, c, x, y, z;
    cin >> a >> b >> c >> x >> y >> z;
    string moves = binMoves(a, b, c, x, y, z);
    if (moves == "-1") {
        cout << -1 << '\n';
    } else {
        cout << moves.size() << '\n';
        if (!moves.empty()) cout << moves << '\n';
    }
    return 0;
}
