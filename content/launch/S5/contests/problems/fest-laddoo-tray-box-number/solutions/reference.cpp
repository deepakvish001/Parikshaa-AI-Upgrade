#include <bits/stdc++.h>
using namespace std;

long long boxes(long long x, long long k) {
    int d = 0;
    while ((x >> d) > k) d++;
    long long extra = (x >> d) == k ? x & ((1LL << d) - 1) : 0;
    return (1LL << d) + extra;
}

// Return {box number, laddoos in it} for laddoo p.
pair<long long, long long> findBox(long long n, long long k, long long p) {
    long long before = 0;
    while (n > k) {
        long long left = n - n / 2;  // viz: cut
        if (p <= left) {
            n = left;
        } else {
            before += boxes(left, k);  // viz: right
            p -= left;
            n -= left;
        }
    }
    return {before + 1, n};
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long n, k, p;
        cin >> n >> k >> p;
        auto [box, size] = findBox(n, k, p);
        cout << box << ' ' << size << '\n';
    }
    return 0;
}
