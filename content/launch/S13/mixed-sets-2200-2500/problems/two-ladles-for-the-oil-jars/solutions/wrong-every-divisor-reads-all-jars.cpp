#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (long long& x : a) cin >> x;
    long long biggest = 0, floor_gcd = 0;
    for (int i = 1; i < n; i++) {
        biggest = max(biggest, a[i]);
        floor_gcd = __gcd(floor_gcd, a[i]);
    }
    vector<long long> ladles = {1};
    long long x = a[0];
    for (long long p = 2; p <= 1000; p++) {
        size_t old = ladles.size();
        long long power = 1;
        while (x % p == 0) {
            x /= p;
            power *= p;
            for (size_t i = 0; i < old; i++) ladles.push_back(ladles[i] * power);
        }
    }
    long long sum = 0;
    for (long long g : ladles) {
        long long h = 0;
        for (int i = 1; i < n && h != floor_gcd; i++)
            if (a[i] % g != 0) h = __gcd(h, a[i]);
        sum = (sum + (h > 0 ? h : biggest)) % 998244353;
    }
    cout << sum << '\n';
}
