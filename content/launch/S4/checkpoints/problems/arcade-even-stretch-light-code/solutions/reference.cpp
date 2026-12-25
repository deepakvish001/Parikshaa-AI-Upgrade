#include <bits/stdc++.h>
using namespace std;

// Count the blocks of even length whose XOR is k.
long long countEvenMatches(int k, const vector<int>& a) {
    const int SIZE = 1 << 17;
    vector<int> seen[2];
    seen[0].assign(SIZE, 0);
    seen[1].assign(SIZE, 0);
    seen[0][0] = 1;
    int prefix = 0;
    long long total = 0;
    for (int i = 1; i <= (int)a.size(); i++) {
        prefix ^= a[i - 1];
        total += seen[i % 2][prefix ^ k];  // viz: round
        seen[i % 2][prefix]++;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << countEvenMatches(k, a) << '\n';
    return 0;
}
