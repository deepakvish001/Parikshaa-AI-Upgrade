#include <bits/stdc++.h>
using namespace std;

// Return the smallest row, or "-1".
string ticketBoard(int n, int u, int k) {
    int z = n - u, blocks = k + 1;
    for (int start = 0; start < 2; start++) {
        int nBlocks = start == 0 ? (blocks + 1) / 2 : blocks / 2;
        int uBlocks = blocks - nBlocks;
        if (nBlocks > z || uBlocks > u || (nBlocks == 0 && z > 0) || (uBlocks == 0 && u > 0)) continue;
        string row;
        int seenN = 0, seenU = 0;
        for (int i = 0; i < blocks; i++) {
            char letter = (i + start) % 2 == 0 ? 'N' : 'U';
            int size = 1;
            if (letter == 'N') {
                if (++seenN == 1) size = z - nBlocks + 1;
            } else {
                if (++seenU == uBlocks) size = u - uBlocks + 1;
            }
            row.append(size, letter);  // viz: block
        }
        return row;
    }
    return "-1";
}

int main() {
    int n, u, k;
    cin >> n >> u >> k;
    cout << ticketBoard(n, u, k) << '\n';
    return 0;
}
