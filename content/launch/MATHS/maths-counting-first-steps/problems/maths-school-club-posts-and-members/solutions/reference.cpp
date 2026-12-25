#include <bits/stdc++.h>
using namespace std;

// n students, a club of k, of which d hold named posts. Return the number of clubs modulo 1000000007.
long long countClubs(int n, int k, int d) {
    const long long mod = 1000000007LL;
    if (k > n) return 0;
    int freeCount = n - d, plain = k - d;
    vector<long long> row(freeCount + 1, 0);
    row[0] = 1;
    for (int i = 1; i <= freeCount; i++) {
        for (int j = i; j > 0; j--) row[j] = (row[j] + row[j - 1]) % mod;
        row[0] = 1;  // viz: row
    }
    long long ways = row[plain];
    for (int post = 0; post < d; post++) {
        ways = ways * (n - post) % mod;  // viz: post
    }
    return ways;
}

int main() {
    int n, k, d;
    cin >> n >> k >> d;
    cout << countClubs(n, k, d) << '\n';
    return 0;
}
