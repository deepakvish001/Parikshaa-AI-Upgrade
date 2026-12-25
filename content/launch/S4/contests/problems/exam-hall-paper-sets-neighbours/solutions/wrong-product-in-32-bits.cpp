#include <bits/stdc++.h>
using namespace std;

long long samePairs(long long r, long long c, long long k) {
    long long pairs = 0;
    if (k == 1) pairs += r * (c - 1);
    if (c % k == 0) pairs += (int)c * (int)(r - 1);
    return pairs;  // viz: hall
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long r, c, k;
        cin >> r >> c >> k;
        cout << samePairs(r, c, k) << '\n';
    }
    return 0;
}
