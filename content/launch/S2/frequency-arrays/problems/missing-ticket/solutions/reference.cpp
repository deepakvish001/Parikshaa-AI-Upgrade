#include <bits/stdc++.h>
using namespace std;

// 1 + 2 + ... + n = n(n + 1) / 2. Take away the tickets we have: what is left is the
// lost one. Both sums can pass 2^31 - 1, so they are long long.
long long findMissing(int n, const vector<int>& tickets) {
    long long expected = (long long)n * (n + 1) / 2;
    long long total = 0;
    for (int i = 0; i < (int)tickets.size(); i++) {
        total += tickets[i];  // viz: add
    }
    long long missing = expected - total;  // viz: result
    return missing;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> tickets(n - 1);
    for (int i = 0; i < n - 1; i++) cin >> tickets[i];
    cout << findMissing(n, tickets) << '\n';
    return 0;
}
