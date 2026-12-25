#include <bits/stdc++.h>
using namespace std;

// parent[i] is p_i for i = 2..n; crates[i] is a_i; both are 1-based. Return n numbers.
vector<int> winningMoves(int n, const vector<int>& parent, const vector<int>& crates) {
    vector<int> colour(n + 1, 0);
    for (int i = 2; i <= n; i++) colour[i] = colour[parent[i]] ^ 1;
    int x[2] = {0, 0}, odd[2] = {0, 0};
    for (int v = 1; v <= n; v++) x[colour[v] ^ 1] ^= crates[v];
    auto good = [&](int c, int child, int up) {
        int need = (crates[up] ^ x[c]) - crates[up];
        return need > 0 && need <= crates[child] ? 1 : 0;
    };
    for (int v = 1; v <= n; v++) {
        int c = colour[v] ^ 1;  // viz: odd
        if ((crates[v] ^ x[c]) < crates[v]) odd[c]++;
    }
    vector<int> even[2] = {vector<int>(n + 1, 0), vector<int>(n + 1, 0)};
    for (int i = 2; i <= n; i++) even[colour[i]][1] += good(colour[i], i, parent[i]);
    for (int i = 2; i <= n; i++) {
        int p = parent[i], c = colour[i];
        even[0][i] = even[0][p];
        even[1][i] = even[1][p];
        even[c][i] -= good(c, i, p);
        even[c ^ 1][i] += good(c ^ 1, p, i);  // viz: turn
    }
    vector<int> out;
    for (int r = 1; r <= n; r++) out.push_back(odd[colour[r]] + even[colour[r]][r]);
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> parent(n + 1, 0), crates(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int i = 1; i <= n; i++) cin >> crates[i];
    vector<int> out = winningMoves(n, parent, crates);
    for (int i = 0; i < n; i++) cout << out[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
