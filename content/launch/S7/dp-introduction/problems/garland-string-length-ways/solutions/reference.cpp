#include <bits/stdc++.h>
using namespace std;

int garlandWays(int n, int lo, int hi) {
    const long long M = 1000000007;
    vector<long long> ways(n + 1, 0);
    ways[0] = 1;
    long long window = 0;
    for (int i = 1; i <= n; i++) {
        if (i >= lo) window = (window + ways[i - lo]) % M;
        if (i > hi) window = (window - ways[i - hi - 1] + M) % M;
        ways[i] = window;  // viz: size
    }
    return ways[n];
}

int main() {
    int n, lo, hi;
    cin >> n >> lo >> hi;
    cout << garlandWays(n, lo, hi) << '\n';
    return 0;
}
