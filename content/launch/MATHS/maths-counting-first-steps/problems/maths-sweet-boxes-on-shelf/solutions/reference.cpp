#include <bits/stdc++.h>
using namespace std;

// counts[0] is flavour 1. Return the number of shelves modulo 1000000007.
long long countShelves(vector<int> counts) {
    const long long mod = 1000000007LL;
    if (counts[0] == 0) return 0;
    counts[0]--;
    int size = 0;
    for (int c : counts) size += c;
    vector<vector<int>> table(size + 1);
    for (int i = 0; i <= size; i++) {
        table[i].assign(i + 1, 1);
        for (int j = 1; j < i; j++) table[i][j] = (table[i - 1][j - 1] + table[i - 1][j]) % mod;
    }
    long long ways = 1;
    int total = 0;
    for (int c : counts) {
        total += c;
        ways = ways * table[total][c] % mod;  // viz: flavour
    }
    return ways;
}

int main() {
    int m;
    cin >> m;
    vector<int> counts(m);
    for (int& c : counts) cin >> c;
    cout << countShelves(counts) << '\n';
    return 0;
}
