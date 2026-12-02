#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &v : a) cin >> v;
    // Correct but slow: every pair, with an exact square root test; about 5 * 10^9 pairs for n = 10^5
    long long pairs = 0;
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            long long p = a[i] * a[j];
            long long r = (long long)sqrtl((long double)p);
            while (r * r > p) r--;
            while ((r + 1) * (r + 1) <= p) r++;
            if (r * r == p) pairs++;
        }
    }
    cout << pairs << '\n';
    return 0;
}
