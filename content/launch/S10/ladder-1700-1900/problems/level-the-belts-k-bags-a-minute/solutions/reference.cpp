#include <bits/stdc++.h>
using namespace std;

long long minMinutes(int n, int k, const vector<int>& a) {
    long long total = 0, small = a[0], big = a[0];
    for (int x : a) {
        total += x;
        small = std::min(small, (long long)x);
        big = std::max(big, (long long)x);  // viz: read
    }
    if (k == n) return small == big ? 0 : -1;
    long long g = __gcd(n, k);
    if (total % g) return -1;
    long long step = k / g;
    long long r0 = step, r1 = (n / g) % step, x0 = 0, x1 = 1;
    while (r1 != 0) {
        long long q = r0 / r1;
        long long r = r0 - q * r1, x = x0 - q * x1;
        r0 = r1, r1 = r, x0 = x1, x1 = x;
    }
    long long inverse = (x0 % step + step) % step;
    long long rest = (total / g % step) * inverse % step;
    long long low = std::max(big, (total - k * small + n - k - 1) / (n - k));
    long long target = low + ((rest - low) % step + step) % step;
    return (n * target - total) / k;  // viz: done
}

int main() {
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << minMinutes(n, k, a) << '\n';
    return 0;
}
