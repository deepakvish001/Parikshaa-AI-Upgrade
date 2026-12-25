#include <bits/stdc++.h>
using namespace std;

// right[i] and down[i] are strings of the signs = ! . Return the count modulo 10^9 + 7.
int plantingWays(int n, int m, long long k, const vector<string>& right, const vector<string>& down) {
    const long long mod = 1000000007;
    k %= mod;
    // a state has 3 bits for the label of each column, 0 = forgotten; slot gives its place in the list
    vector<int> slot(1 << (3 * m), -1), states = {0}, nextStates;
    vector<long long> ways = {1}, nextWays;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            char leftSign = j ? right[i][j - 1] : '.', upSign = i ? down[i - 1][j] : '.';
            bool dropLeft = j > 0 && (i == n - 1 || down[i][j - 1] == '.');
            bool dropHere = j == m - 1 && (i == n - 1 || down[i][j] == '.');
            nextStates.clear();
            nextWays.clear();
            for (size_t s = 0; s < states.size(); s++) {
                int label[8], d = 0;
                for (int c = 0; c < m; c++) {
                    label[c] = states[s] >> (3 * c) & 7;
                    d = max(d, label[c]);
                }
                for (int x = 1; x <= d + 1; x++) {
                    if (leftSign != '.' && (x == label[j - 1]) != (leftSign == '=')) continue;
                    if (upSign != '.' && (x == label[j]) != (upSign == '=')) continue;
                    long long add = x <= d ? ways[s] : ways[s] * ((k - (d > 0) + mod) % mod) % mod;
                    int name[9] = {0}, used = 0, to = 0;
                    for (int c = 0; c < m; c++) {
                        int y = c == j ? x : label[c];
                        if ((c == j - 1 && dropLeft) || (c == j && dropHere)) y = 0;
                        if (y && !name[y]) name[y] = ++used;
                        to |= name[y] << (3 * c);
                    }
                    if (slot[to] < 0) {
                        slot[to] = nextStates.size();
                        nextStates.push_back(to);
                        nextWays.push_back(0);
                    }
                    nextWays[slot[to]] = (nextWays[slot[to]] + add) % mod;
                }
            }
            for (int s : nextStates) slot[s] = -1;
            swap(states, nextStates);  // viz: pit
            swap(ways, nextWays);
        }
    }
    long long total = 0;
    for (long long w : ways) total += w;
    return total % mod;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long k;
    cin >> n >> m >> k;
    vector<string> right(n), down(n - 1);
    if (m > 1)
        for (auto& row : right) cin >> row;
    for (auto& row : down) cin >> row;
    cout << plantingWays(n, m, k, right, down) << '\n';
    return 0;
}
