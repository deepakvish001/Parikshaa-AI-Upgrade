#include <bits/stdc++.h>
using namespace std;

int beat(int k, long long m) {
    if (k == 1) return 1;
    long long half = 1LL << (k - 2);
    if (m <= half) return beat(k - 1, half + 1 - m);  // viz: left
    if (m == half + 1) return k;  // viz: middle
    return beat(k - 1, m - half - 1);  // viz: right
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int k;
        long long m;
        cin >> k >> m;
        cout << beat(k, m) << '\n';
    }
    return 0;
}
