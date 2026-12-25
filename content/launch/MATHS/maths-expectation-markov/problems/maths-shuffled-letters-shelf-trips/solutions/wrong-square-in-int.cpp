#include <bits/stdc++.h>
using namespace std;

// v holds n village codes. Return {p, q} in lowest terms.
pair<long long, long long> shelfTrips(int n, vector<int> v) {
    sort(v.begin(), v.end());
    long long squares = 0, run = 0;
    for (int i = 0; i < n; i++) {
        run = (i > 0 && v[i] == v[i - 1]) ? run + 1 : 1;
        squares += 2 * run - 1;  // viz: letter
    }
    long long p = n + (long long)(int)((unsigned)n * (unsigned)n) - squares;
    long long g = __gcd(p, (long long)n);
    return {p / g, n / g};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> v(n);
    for (int& x : v) cin >> x;
    auto [p, q] = shelfTrips(n, v);
    cout << p << ' ' << q << '\n';
    return 0;
}
