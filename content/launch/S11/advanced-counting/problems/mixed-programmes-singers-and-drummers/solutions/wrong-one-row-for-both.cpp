#include <bits/stdc++.h>
using namespace std;

// a singers and b drummers. Return the number of splits modulo 1000000007.
long long countLineups(int a, int b) {
    const long long mod = 1000000007LL;
    vector<long long> row(1, 1), first, second;
    int top = a > b ? a : b;
    for (int n = 1; n <= top; n++) {
        row.push_back(0);
        for (int k = n; k >= 1; k--) row[k] = (k * row[k] + row[k - 1]) % mod;  // viz: row
        row[0] = 0;
        if (n == a) first = row;
        if (n == b) second = row;
    }
    long long total = 0, ways = 1;
    for (int k = 1; k <= a && k <= b; k++) {
        ways = ways * k % mod;
        total = (total + ways * (a < b ? first[k] : second[k]) % mod * (a < b ? first[k] : second[k])) % mod;  // viz: add
    }
    return total;
}

int main() {
    int a, b;
    cin >> a >> b;
    cout << countLineups(a, b) << '\n';
    return 0;
}
