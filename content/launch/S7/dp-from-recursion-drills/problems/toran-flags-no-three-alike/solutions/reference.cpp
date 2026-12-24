#include <bits/stdc++.h>
using namespace std;

long long toranWays(int n, long long m) {
    long long single = m, pairEnd = 0;
    for (int flag = 2; flag <= n; flag++) {
        long long fresh = (single + pairEnd) * (m - 1) % 1000000007;  // viz: flag
        pairEnd = single;
        single = fresh;
    }
    return (single + pairEnd) % 1000000007;
}

int main() {
    int n;
    long long m;
    cin >> n >> m;
    cout << toranWays(n, m) << '\n';
    return 0;
}
