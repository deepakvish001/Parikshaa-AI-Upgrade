#include <bits/stdc++.h>
using namespace std;

long long countWalls(int n, int L) {
    const long long mod = 1000000007;
    vector<long long> ways(n + 1, 0);
    ways[0] = 1;
    for (int i = 1; i <= n; i++) {
        long long total = ways[i - 1];
        if (i == L) total += 0;
        else if (i > L) total += ways[i - L - 1];
        ways[i] = total % mod;  // viz: metre
    }
    return ways[n];
}

int main() {
    int n, L;
    cin >> n >> L;
    cout << countWalls(n, L) << '\n';
    return 0;
}
