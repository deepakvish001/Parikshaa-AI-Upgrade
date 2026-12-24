#include <bits/stdc++.h>
using namespace std;

// bill is in the order made. Count close pairs (gap at most d) with a sum divisible by m.
long long countPairs(int n, int m, int d, const vector<int>& bill) {
    vector<int> seen(m, 0);
    long long pairs = 0;
    for (int j = 0; j < n; j++) {
        if (j > d) {
            seen[bill[j - d - 1] % m]--;  // viz: forget
        }
        int r = bill[j] % m;
        pairs += seen[(m - r) % m];  // viz: match
        seen[r]++;
    }
    return pairs;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, d;
    cin >> n >> m >> d;
    vector<int> bill(n);
    for (int& x : bill) cin >> x;
    cout << countPairs(n, m, d, bill) << '\n';
    return 0;
}
