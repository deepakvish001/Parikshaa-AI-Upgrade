#include <bits/stdc++.h>
using namespace std;

// Zeros at the end of a[0] * a[1] * ... written in base b.
long long endingZeros(const vector<int>& a, int b) {
    vector<pair<int, int>> primes;
    for (int d = 2; (long long)d * d <= b; d++) {
        int e = 0;
        while (b % d == 0) {
            b /= d;
            e++;
        }
        if (e) primes.push_back({d, e});
    }
    if (b > 1) primes.push_back({b, 1});
    long long best = -1;
    for (auto [p, e] : primes) {
        long long total = 0;
        for (int x : a) {
            int c = 0;
            while (x % p == 0) {
                x /= p;
                c++;
            }
            total += c;  // viz: add
        }
        if (best < 0 || total / e < best) best = total / e;
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, b;
    cin >> n >> b;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << endingZeros(a, b) << '\n';
    return 0;
}
