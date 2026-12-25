#include <bits/stdc++.h>
using namespace std;

// sum of floor((a * i + b) / m) over 0 <= i < n
long long floorSum(long long n, long long m, long long a, long long b) {
    long long total = 0;
    while (n) {
        total += (n - 1) * n / 2 * (a / m);
        a %= m;
        total += n * (b / m);
        b %= m;
        long long last = a * n + b;
        if (last < m) break;
        n = last / m;
        b = last % m;
        swap(m, a);
    }
    return total;
}

// Return how many i in 1..n have (a * i) % m < (b * i) % m.
long long countBehind(long long n, long long m, long long a, long long b) {
    long long gap = a > b ? a - b : b - a;
    long long behind = floorSum(n + 1, m, a, 0) - floorSum(n + 1, m, b, 0) - floorSum(n + 1, m, gap, 0);
    if (a < b) behind += n * (n + 1) / 2;
    return behind;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long n, m, a, b;
        cin >> n >> m >> a >> b;
        cout << countBehind(n, m, a, b) << '\n';  // viz: dial
    }
    return 0;
}
