#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (long long& x : a) cin >> x;
    map<long long, long long, greater<long long>> groups;
    long long biggest = 0;
    for (int i = 1; i < n; i++) {
        long long& h = groups[__gcd(a[i], a[0])];
        h = __gcd(h, a[i]);
        biggest = max(biggest, a[i]);
    }
    vector<long long> part, value;
    for (auto [d, h] : groups) {
        part.push_back(d);
        value.push_back(h);
    }
    int m = part.size();
    vector<long long> after(m + 1, 0);
    for (int i = m - 1; i >= 0; i--) after[i] = __gcd(after[i + 1], value[i]);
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
        for (int i = 0; i < m; i++)
            if (part[i] % g != 0) {
                h = __gcd(h, value[i]);
                if (after[i + 1] % h == 0) break;
            }
        sum = (sum + (h > 0 ? h : biggest)) % 998244353;
    }
    cout << sum << '\n';
}
