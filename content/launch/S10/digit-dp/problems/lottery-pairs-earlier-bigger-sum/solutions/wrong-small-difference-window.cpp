#include <bits/stdc++.h>
using namespace std;

// n is the number N as a string. Return the count modulo 1000000007.
long long countUpsets(const string& n) {
    const long long MOD = 1000000007LL;
    int off = min(81, 9 * (int)n.size());
    int size = 2 * off + 1;
    vector<long long> ways[4], nxt[4];
    for (int s = 0; s < 4; s++) ways[s].assign(size, 0);
    ways[2][off] = 1;
    for (char ch : n) {
        int top = ch - '0';
        for (int s = 0; s < 4; s++) nxt[s].assign(size, 0);
        for (int s = 0; s < 4; s++) {  // viz: state
            int tight = s / 2, less = s % 2;
            long long moves[4][19] = {};
            for (int dy = 0; dy <= (tight ? top : 9); dy++)
                for (int dx = 0; dx <= (less ? 9 : dy); dx++) {
                    int t = (tight && dy == top) * 2 + (less || dx < dy);
                    moves[t][dx - dy + 9]++;
                }
            for (int t = 0; t < 4; t++)
                for (int k = -9; k <= 9; k++) {
                    long long weight = moves[t][k + 9];
                    if (!weight) continue;
                    for (int j = 0; j < size; j++) {
                        if (j + k < 0 || j + k >= size) continue;
                        nxt[t][j + k] = (nxt[t][j + k] + weight * ways[s][j]) % MOD;
                    }
                }
        }
        for (int s = 0; s < 4; s++) ways[s] = nxt[s];
    }
    long long total = 0;
    for (int s = 1; s < 4; s += 2)
        for (int j = off + 1; j < size; j++) total = (total + ways[s][j]) % MOD;
    return total;
}

int main() {
    string n;
    cin >> n;
    cout << countUpsets(n) << '\n';
    return 0;
}
