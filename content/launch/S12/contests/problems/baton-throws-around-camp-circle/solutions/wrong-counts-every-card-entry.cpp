#include <bits/stdc++.h>
using namespace std;

// n scouts in a circle, a is the card. Return how many scouts ever hold the baton.
long long holders(long long n, const vector<long long>& a) {
    long long total = 0;
    for (long long x : a) total = (total + x) % n;
    long long g = std::gcd(total, n);
    vector<long long> seen;
    seen.reserve(a.size());
    long long at = 0;
    for (long long x : a) {
        seen.push_back(at % g);  // viz: mark
        at = (at + x) % n;
    }
    sort(seen.begin(), seen.end());
    long long different = unique(seen.begin(), seen.end()) - seen.begin();
    return min(n, (long long)a.size() * (n / g));
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n;
    int m;
    cin >> n >> m;
    vector<long long> a(m);
    for (long long& x : a) cin >> x;
    cout << holders(n, a) << '\n';
    return 0;
}
