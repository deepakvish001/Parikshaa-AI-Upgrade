#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, k, m;
    cin >> n >> k >> m;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    for (long long x = 0; x < (1LL << 30); x++) {
        int falls = 0;
        for (int i = 0; i + 1 < n; i++)
            if ((a[i] ^ x) > (a[i + 1] ^ x)) falls++;
        if (falls <= k && --m == 0) {
            cout << x << '\n';
            return 0;
        }
    }
    cout << -1 << '\n';
}
