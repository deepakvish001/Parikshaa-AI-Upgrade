#include <bits/stdc++.h>
using namespace std;

long long countCrossings(const string& field, int lo, int hi) {
    int n = field.size();
    const long long mod = 1000000007;
    vector<long long> sums(n + 1, 0);
    sums[1] = 1;
    long long ways = 1;
    for (int i = 1; i < n; i++) {
        ways = 0;
        if (field[i] == '.' && i >= lo) ways = (sums[i - lo + 1] - sums[max(0, i - hi)] + mod) % mod;
        sums[i + 1] = (sums[i] + ways) % mod;  // viz: stone
    }
    return ways;
}

int main() {
    int lo, hi;
    string field;
    cin >> lo >> hi >> field;
    cout << countCrossings(field, lo, hi) << '\n';
    return 0;
}
