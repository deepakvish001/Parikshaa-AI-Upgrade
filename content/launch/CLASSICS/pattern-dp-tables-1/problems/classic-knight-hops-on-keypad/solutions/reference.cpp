#include <bits/stdc++.h>
using namespace std;

// Return the number of codes of n digits, modulo 1000000007.
long long countCodes(int n) {
    const long long mod = 1000000007;
    const vector<vector<int>> jumps = {{4, 6}, {6, 8}, {7, 9}, {4, 8}, {0, 3, 9}, {}, {0, 1, 7}, {2, 6}, {1, 3}, {2, 4}};
    vector<long long> ways(10, 1);
    for (int length = 2; length <= n; length++) {
        vector<long long> fresh(10, 0);
        for (int d = 0; d < 10; d++) {
            long long sum = 0;
            for (int x : jumps[d]) sum += ways[x];
            fresh[d] = sum % mod;  // viz: land
        }
        ways = fresh;
    }
    long long total = 0;
    for (long long w : ways) total += w;
    return total % mod;
}

int main() {
    int n;
    cin >> n;
    cout << countCodes(n) << '\n';
    return 0;
}
